# Dockerfile

FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app
COPY target/onlinegrocerystore-0.0.1-SNAPSHOT.war app.war
EXPOSE 9091
ENTRYPOINT ["java","-jar","app.war"]


