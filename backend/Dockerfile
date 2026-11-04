# Build with the backend directory as context, preserving the legacy build command.
# Maven distribution only: compilation and tests use the current pinned Java 21 JDK.
FROM maven:3.9.16-eclipse-temurin-21@sha256:99e61abcff91a9b1333463bd8451fb18495d6eba9250ac66a338b518f8278320 AS maven-dist
FROM eclipse-temurin:21.0.13_9-jdk-ubi10-minimal@sha256:3ad3a4cd6682b358bfece8d760c5e4eee7289e4a44d89f3645107015787f09ad AS build
COPY --from=maven-dist /usr/share/maven/ /usr/share/maven/
ENV MAVEN_HOME=/usr/share/maven PATH=/usr/share/maven/bin:$PATH
ENV JAVA_TOOL_OPTIONS="-XX:ActiveProcessorCount=2 -Xmx512m"
WORKDIR /workspace
ARG MAVEN_CACHE_ID=shopease-java21
COPY pom.xml .
COPY src src
RUN --mount=type=cache,id=${MAVEN_CACHE_ID},target=/root/.m2,sharing=locked mvn -B package

FROM eclipse-temurin:21.0.13_9-jre-ubi10-minimal@sha256:981554315ec8b9d55b35307d3e514e22a409277ae932a5c73ba5605bfeb71eef
WORKDIR /app
RUN groupadd --gid 10001 shopease && useradd --uid 10001 --gid shopease --no-create-home shopease
COPY --from=build /workspace/target/ecommerce-system-0.0.1-SNAPSHOT.jar app.jar
RUN chown -R shopease:shopease /app
USER 10001:10001
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
