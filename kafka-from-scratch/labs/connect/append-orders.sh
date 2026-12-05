#!/bin/sh
set -eu
printf 'order placed at %s\n' "$(date -u +%FT%TZ)" >> /data/orders.txt
printf 'One line appended to orders.txt.\n'
