# The image holds only the tools: a JDK 17, pinned by tag and digest, and the Maven that the
# wrapper names. The code of the labs is not copied: compose.yaml mounts this folder.
FROM eclipse-temurin:17.0.21.1_2-jdk-noble@sha256:e1023fefc4dc08fe5d48911edd23a43534c131cd06565857761a6485c59066c4

# Installed once, here, so that no run has to download it again.
ENV MAVEN_USER_HOME=/opt/maven
COPY mvnw /tmp/wrapper/
COPY .mvn /tmp/wrapper/.mvn/
RUN sh /tmp/wrapper/mvnw --version && rm -r /tmp/wrapper

# What Maven compiles stays in the container and goes away with it: nothing is written to your
# folder, and two runs never share compiled classes.
ENV LAB_TARGET=/tmp/target

# The web labs listen on every address of the container; compose.yaml publishes only 127.0.0.1.
ENV LAB_ADDRESS=0.0.0.0

# Several containers can download to the same cache at once: each one takes a lock on the file.
ENV MAVEN_ARGS="-Daether.syncContext.named.factory=file-lock -Daether.syncContext.named.nameMapper=file-gav -Daether.syncContext.named.time=600"

# Short runs: start fast instead of optimizing for the long term.
ENV MAVEN_OPTS="-XX:TieredStopAtLevel=1 -XX:+UseSerialGC"

WORKDIR /labs
ENTRYPOINT ["java", "-XX:TieredStopAtLevel=1", "Lab.java"]
