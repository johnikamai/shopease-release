"""Exercise production configuration guards with a fake Java command; no application or network starts."""
from pathlib import Path
import os,subprocess,tempfile,shutil
root=Path(__file__).resolve().parents[2]
bash=Path(r'C:\Program Files\Git\bin\bash.exe') if os.name=='nt' else Path(shutil.which('bash') or '/missing-bash')
if not bash.exists():raise SystemExit('BLOCKED: Bash runtime unavailable; run this guard test in Linux CI')
(root/'.local/tmp').mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory(prefix='entrypoint-',dir=root/'.local/tmp') as directory:
 p=Path(directory);(p/'java').write_text('#!/bin/sh\necho JAVA_STUB_REACHED\n',encoding='utf8')
 env=os.environ.copy();env.update(SPRING_PROFILES_ACTIVE='render',APP_MODULE='services/auth-service',SERVICE_HOST='auth.internal',DISCOVERY_HOST='discovery.internal',DB_HOST='mysql.example.test',DB_NAME='shopease_auth',DB_USERNAME='fixture',DB_PASSWORD='test-only',SERVICE_INTERNAL_KEY='test-only-key-with-at-least-32-bytes',JWT_SECRET='test-only-key-with-at-least-32-bytes',BREVO_API_KEY='test-only-not-a-provider-key',BREVO_SENDER_EMAIL='sender@example.test',BREVO_SENDER_NAME='Fixture',CORS_ALLOWED_ORIGINS='https://shop.example.test',DEMO_PAYMENTS='false',DB_SSL_MODE='VERIFY_IDENTITY')
 shell_path=('/'+p.drive[0].lower()+p.as_posix()[2:]) if os.name=='nt' else p.as_posix()
 command=f'export PATH="{shell_path}:$PATH"; chmod +x "{shell_path}/java"; exec sh deploy/start-java.sh'
 cases=[('valid guarded configuration',{},0),('production demo payments',{'DEMO_PAYMENTS':'true'},2),('loopback database',{'DB_HOST':'localhost'},2),('wildcard CORS',{'CORS_ALLOWED_ORIGINS':'https://*.example.test'},2),('plaintext database',{'DB_SSL_MODE':'DISABLED'},2),('short internal key',{'SERVICE_INTERNAL_KEY':'short'},2),('missing email key',{'BREVO_API_KEY':''},2)]
 for name,changes,code in cases:
  r=subprocess.run([str(bash),'-c',command],cwd=root,env=env|changes,capture_output=True,text=True)
  assert r.returncode==code,(name,r.returncode,r.stderr)
  assert ('JAVA_STUB_REACHED' in r.stdout)==(code==0),name
  print('PASS',name)
