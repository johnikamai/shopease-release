# Maven distribution only: compilation and tests use the current pinned Java 21 JDK.
FROM maven:3.9.16-eclipse-temurin-21@sha256:99e61abcff91a9b1333463bd8451fb18495d6eba9250ac66a338b518f8278320 AS maven-dist
FROM eclipse-temurin:21.0.13_9-jdk-ubi10-minimal@sha256:3ad3a4cd6682b358bfece8d760c5e4eee7289e4a44d89f3645107015787f09ad AS build
COPY --from=maven-dist /usr/share/maven/ /usr/share/maven/
ENV MAVEN_HOME=/usr/share/maven PATH=/usr/share/maven/bin:$PATH
ENV JAVA_TOOL_OPTIONS="-XX:ActiveProcessorCount=2 -Xmx512m"
WORKDIR /workspace
ARG MAVEN_CACHE_ID=shopease-java21
COPY services/service-common/ services/service-common/
RUN --mount=type=cache,id=${MAVEN_CACHE_ID},target=/root/.m2,sharing=locked mvn -B -f services/service-common/pom.xml install
ARG MODULE=services/recommendation-service
COPY services/ services/
COPY api-gateway/ api-gateway/
COPY discovery-server/ discovery-server/
RUN --mount=type=cache,id=${MAVEN_CACHE_ID},target=/root/.m2,sharing=locked case "$MODULE" in api-gateway|discovery-server|services/auth-service|services/product-service|services/order-service|services/payment-service|services/notification-service|services/recommendation-service) ;; *) exit 2 ;; esac \
    && mvn -B -f "$MODULE/pom.xml" package \
    && mkdir -p /tmp/test-evidence/common /tmp/test-evidence/module \
    && cp -r services/service-common/target/surefire-reports/. /tmp/test-evidence/common/ \
    && if [ ! -d "$MODULE/target/surefire-reports" ]; then true; else cp -r "$MODULE/target/surefire-reports/." /tmp/test-evidence/module/; fi \
    && cp "$MODULE"/target/*-1.0.0.jar /tmp/app.jar

FROM eclipse-temurin:21.0.13_9-jre-ubi10-minimal@sha256:981554315ec8b9d55b35307d3e514e22a409277ae932a5c73ba5605bfeb71eef
ARG MODULE=services/recommendation-service
ENV APP_MODULE=$MODULE     SPRING_CONFIG_ADDITIONAL_LOCATION=optional:file:/app/config/     JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=65 -XX:InitialRAMPercentage=10 -XX:+ExitOnOutOfMemoryError"
WORKDIR /app
RUN groupadd --gid 10001 shopease && useradd --uid 10001 --gid shopease --no-create-home shopease
COPY --from=build /tmp/app.jar /app/app.jar
COPY deploy/config/ /app/config/
COPY deploy/start-java.sh /app/start-java.sh
RUN chmod 0555 /app/start-java.sh && chown -R shopease:shopease /app
# Optional public provider CA, authenticated by its approved PEM-file SHA-256.
ARG MYSQL_CA_SHA256
RUN --mount=type=secret,id=mysql_ca_pem \
    if [ -f /run/secrets/mysql_ca_pem ]; then \
      test -n "$MYSQL_CA_SHA256" \
      && echo "$MYSQL_CA_SHA256  /run/secrets/mysql_ca_pem" | sha256sum -c - \
      && keytool -importcert -noprompt -trustcacerts -alias shopease-managed-mysql \
         -file /run/secrets/mysql_ca_pem -keystore "$JAVA_HOME/lib/security/cacerts" -storepass changeit; \
    fi
USER 10001:1000
EXPOSE 10000
ENTRYPOINT ["/app/start-java.sh"]
