FROM container-registry.oracle.com/mysql/community-server:8.4.13@sha256:68d16b54ba323db45375337dc8289b4e8508f5bef51a634c92b7b76bb393df52
USER root
RUN microdnf remove -y mysql-shell \
 && microdnf update -y curl libcurl libbrotli pcre2 xz-libs \
 && microdnf clean all \
 && mysql --version | grep -F '8.4.13' \
 && command -v mysqldump \
 && ! command -v mysqlsh
COPY deploy/mysql/10-owned-schemas.sh /docker-entrypoint-initdb.d/10-owned-schemas.sh
RUN chmod 0555 /docker-entrypoint-initdb.d/10-owned-schemas.sh
EXPOSE 3306
