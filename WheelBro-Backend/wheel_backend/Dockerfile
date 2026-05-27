# ============================
# Stage 1: Build with Maven
# ============================
FROM eclipse-temurin:17-jdk-focal AS build
WORKDIR /app

# Copy maven wrapper and pom file first (for dependency caching)
COPY mvnw .
COPY .mvn .mvn
COPY pom.xml .

# Give execution permission to mvnw
RUN chmod +x mvnw

# Resolve dependencies (cached layer)
RUN ./mvnw dependency:go-offline -B

# Copy source code and build
COPY src src
RUN ./mvnw clean package -DskipTests

# ============================
# Stage 2: Runtime
# ============================
FROM eclipse-temurin:17-jre-focal
WORKDIR /app

# Copy the built jar from stage 1
COPY --from=build /app/target/wheel_backend-0.0.1-SNAPSHOT.jar app.jar

# Expose port
EXPOSE 8080

# Environment variables
ENV SPRING_PROFILES_ACTIVE=prod
ENV JAVA_OPTS="-Xms256m -Xmx512m"

# Health check
HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
  CMD curl -f http://localhost:8080/api/vehicles || exit 1

# Run the application with JVM tuning
ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -Dserver.port=8080 -jar app.jar"]
