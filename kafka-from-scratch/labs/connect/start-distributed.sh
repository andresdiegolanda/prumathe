#!/bin/sh
set -eu
mkdir -p /data
touch /data/orders.txt
exec /opt/kafka/bin/connect-distributed.sh /course/connect/distributed.properties
