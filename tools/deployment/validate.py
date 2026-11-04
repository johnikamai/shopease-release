"""Validate prepared deployment files locally. Never creates cloud resources."""
import argparse
import json
import pathlib
import re
import yaml
import jsonschema

ROOT = pathlib.Path(__file__).resolve().parents[2]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--schema', required=True, help='Local copy of https://render.com/schema/render.yaml.json')
    args = parser.parse_args()
    blueprint = yaml.safe_load((ROOT / 'render.self-hosted.yaml').read_text(encoding='utf-8'))
    schema = json.loads(pathlib.Path(args.schema).read_text(encoding='utf-8-sig'))
    jsonschema.Draft202012Validator(schema).validate(blueprint)
    services = {item['name']: item for item in blueprint['services']}
    assert len(services) == 9
    assert [name for name, item in services.items() if item['type'] == 'web'] == ['shopease-gateway']
    assert {item['region'] for item in services.values()} == {'singapore'}
    assert services['shopease-gateway']['maintenanceMode']['enabled'] is True
    assert services['shopease-gateway']['healthCheckPath'] == '/actuator/health'
    assert services['shopease-mysql']['disk']['mountPath'] == '/var/lib/mysql'
    for name, item in services.items():
        assert item['autoDeployTrigger'] == 'off'
        assert item['plan'] == '1c-2g'
        assert (ROOT / item['dockerfilePath']).is_file()
        if item['type'] == 'pserv':
            assert 'healthCheckPath' not in item, 'Render private services use TCP checks only'
        for env in item.get('envVars', []):
            if re.search('PASSWORD|SECRET|API_KEY', env.get('key', '')):
                assert 'value' not in env, 'Do not hardcode deployment secrets'
            if 'fromService' in env:
                assert env['fromService']['name'] in services
    for owner in ['auth', 'product', 'order', 'payment', 'notification', 'recommendation']:
        values = {env.get('key'): env for env in services['shopease-' + owner]['envVars']}
        assert values['DB_NAME']['value'] == 'shopease_' + owner
        assert values['DB_USERNAME']['value'] == 'shopease_' + owner
        assert values['DB_PASSWORD']['fromService']['envVarKey'] == owner.upper() + '_DB_PASSWORD'
    groups = blueprint['envVarGroups'][0]['envVars']
    assert next(env for env in groups if env['key'] == 'NOTIFICATION_DELIVERY_ENABLED')['value'] == 'false'
    profile_text = (ROOT / 'deploy/config/application-render.yml').read_text(encoding='utf-8')
    assert not re.search(r'localhost|127\.0\.0\.1|8087', profile_text)
    profile = yaml.safe_load(profile_text)
    assert profile['server']['port'] == '${PORT:10000}'
    assert profile['spring']['jpa']['hibernate']['ddl-auto'] == 'validate'
    cors = profile['spring']['cloud']['gateway']['server']['webflux']['globalcors']['corsConfigurations']['[/**]']
    assert cors['allowedOrigins'] == '${CORS_ALLOWED_ORIGINS}'
    assert cors['allowedOriginPatterns'] == '${CORS_ALLOWED_ORIGINS}'
    gateway_config = yaml.safe_load((ROOT / 'api-gateway/src/main/resources/application.yml').read_text(encoding='utf-8'))
    assert len(gateway_config['spring']['cloud']['gateway']['server']['webflux']['routes']) == 9
    assert profile['eureka']['instance']['prefer-ip-address'] is False
    managed = yaml.safe_load((ROOT / 'render.yaml').read_text(encoding='utf-8'))
    assert managed == yaml.safe_load((ROOT / 'render.managed.yaml').read_text(encoding='utf-8'))
    jsonschema.Draft202012Validator(schema).validate(managed)
    assert len(managed['services']) == 8
    assert [s['name'] for s in managed['services'] if s['type']=='web'] == ['shopease-gateway']
    assert next(e for e in managed['envVarGroups'][0]['envVars'] if e.get('key')=='DB_SSL_MODE')['value']=='VERIFY_IDENTITY'
    for service in managed['services']:
        assert service['autoDeployTrigger']=='off'
        values={e.get('key'):e for e in service['envVars']}
        if 'DB_NAME' in values:
            for name in ['DB_HOST','DB_USERNAME','DB_PASSWORD']:
                assert values[name]['sync'] is False
        assert all(e.get('fromService',{}).get('name')!='shopease-mysql' for e in service['envVars'])
    compose = yaml.safe_load((ROOT / 'docker-compose.yml').read_text(encoding='utf-8'))
    assert compose['name'] == 'shopease-preview'
    assert len(compose['services']) == 9
    assert 'ports' not in compose['services']['mysql']
    mysql_health = compose['services']['mysql']['healthcheck']['test']
    assert mysql_health[0] == 'CMD-SHELL'
    assert 'mysql --protocol=TCP -h 127.0.0.1' in mysql_health[1] and 'SELECT 1' in mysql_health[1]
    assert '$${MYSQL_ROOT_PASSWORD}' in mysql_health[1], 'Health must authenticate against the final TCP server, not the temporary initialization socket'
    for name, item in compose['services'].items():
        if name != 'api-gateway':
            assert 'ports' not in item
    assert not re.search(r'PASSWORD:\s*root\b|DB_PASS[=:]\s*root\b', (ROOT / 'docker-compose.yml').read_text())
    container = yaml.safe_load((ROOT / 'deploy/config/application-container.yml').read_text(encoding='utf-8'))
    container_cors = container['spring']['cloud']['gateway']['server']['webflux']['globalcors']['corsConfigurations']['[/**]']
    assert container_cors['allowedOrigins'] == '${CORS_ALLOWED_ORIGINS}'
    assert container_cors['allowedOriginPatterns'] == '${CORS_ALLOWED_ORIGINS}'
    assert 'globalcors' not in container['spring']['cloud']['gateway']
    assert container['spring']['lifecycle']['timeout-per-shutdown-phase'] == '30s'
    assert compose['services']['api-gateway']['ports'] == ['127.0.0.1:${GATEWAY_BIND_PORT:-8080}:10000']
    for name, item in compose['services'].items():
        assert item['stop_grace_period'] == ('60s' if name == 'mysql' else '45s')
        if name != 'mysql':
            health = item['healthcheck']
            assert health['test'][:2] == ['CMD', 'curl'] and '--fail' in health['test']
            assert health['test'][-1] == 'http://127.0.0.1:10000/actuator/health'
            assert health['start_period'] == '120s' and health['timeout'] == '5s'
    image_lock = json.loads((ROOT / 'deploy/images.lock.json').read_text())
    assert (ROOT / 'Dockerfile').read_bytes() == (ROOT / 'api-gateway/Dockerfile').read_bytes(), 'The root Gateway build must match the qualified module build'
    for module in ['api-gateway', 'discovery-server', *['services/' + owner + '-service' for owner in ['auth', 'product', 'order', 'payment', 'notification', 'recommendation']]]:
        dockerfile = (ROOT / module / 'Dockerfile').read_text(encoding='utf-8')
        assert 'FROM ' + image_lock['mavenDistribution'] + ' AS maven-dist' in dockerfile
        assert 'FROM ' + image_lock['javaBuild'] + ' AS build' in dockerfile
        assert '-DskipTests' not in dockerfile and 'mvn -B' in dockerfile
        assert 'FROM ' + image_lock['javaRuntime'] in dockerfile
        assert 'ARG MODULE=' + module in dockerfile
        assert 'USER 10001:1000' in dockerfile, 'Keep non-root UID 10001 and Render secret-file GID 1000'
        assert '--mount=type=secret,id=mysql_ca_pem' in dockerfile and 'ARG MYSQL_CA_SHA256' in dockerfile
        assert 'sha256sum -c -' in dockerfile and '-importcert' in dockerfile and 'lib/security/cacerts' in dockerfile, 'Authenticate the public CA and preserve existing public trust roots'
        assert 'ENTRYPOINT ["/app/start-java.sh"]' in dockerfile
    test_overlay = yaml.safe_load((ROOT / 'compose.migration-test.yaml').read_text(encoding='utf-8'))
    expected_ports = {'mysql': (33306, 3306), 'discovery-server': (9761, 10000),
        'auth-service': (9081, 10000), 'product-service': (9082, 10000), 'order-service': (9083, 10000),
        'payment-service': (9084, 10000), 'notification-service': (9085, 10000), 'recommendation-service': (9086, 10000)}
    assert set(test_overlay['services']) == set(expected_ports)
    for name, (host, internal) in expected_ports.items():
        assert test_overlay['services'][name]['ports'] == [f'127.0.0.1:{host}:{internal}']
        assert set(test_overlay['services'][name]) == {'ports'}, 'Test overlay must not change volumes, images, data or credentials'
    legacy_docker = (ROOT / 'backend/Dockerfile').read_text(encoding='utf-8')
    assert image_lock['mavenDistribution'] in legacy_docker and image_lock['javaBuild'] in legacy_docker and image_lock['javaRuntime'] in legacy_docker
    assert '-DskipTests' not in legacy_docker and 'USER 10001:10001' in legacy_docker
    assert 'COPY pom.xml .' in legacy_docker and 'COPY src src' in legacy_docker, 'Preserve the legacy backend-directory Docker build context'
    mysql_docker = (ROOT / 'deploy/mysql/Dockerfile').read_text()
    assert 'FROM ' + image_lock['mysqlBase'] in mysql_docker
    assert 'microdnf remove -y mysql-shell' in mysql_docker
    assert 'microdnf update -y curl libcurl libbrotli pcre2 xz-libs' in mysql_docker
    assert 'temurin-17' not in legacy_docker and 'temurin:17' not in legacy_docker
    print('PASS eight Java 21 module Dockerfiles; container Gateway namespace; bounded shutdown grace; configurable loopback Gateway port')
    print('PASS official Render schema; nine services; private network; owned credentials; no hardcoded secrets')
    print('PASS maintenance/delivery gates; dynamic port; no production loopback; validate-only DDL')
    print('PASS isolated Compose volume/network and Gateway-only host port')
    print('PASS managed MySQL Blueprint: eight services, external secrets, identity-verified TLS')


if __name__ == '__main__':
    main()
