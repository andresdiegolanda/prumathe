# The JDK of the course, pinned by tag and digest. Changing it is a deliberate step: every
# record of the kit is written again with the new one.
FROM eclipse-temurin:21.0.13.1_2-jdk-noble@sha256:94b1944cddd1829ecf6adec6f7b0dd9eb8727320d91309cf053ee9429baf5630 AS recorder

# The lab command: the kit's own tool, compiled with that same JDK.
COPY tools/ /opt/lab/src/
RUN javac -d /opt/lab/classes $(find /opt/lab/src -name '*.java') \
 && printf '#!/bin/sh\nexec java -cp /opt/lab/classes course.lab.Lab "$@"\n' > /usr/local/bin/lab \
 && chmod +x /usr/local/bin/lab

WORKDIR /lab
CMD ["bash"]

# The image of the live viewer: that one, with the page that "lab visor" serves.
FROM recorder
COPY visor/ /opt/lab/visor/
