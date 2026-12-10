#!/bin/sh

while :
do
  node --enable-source-maps dist/main.js || true

  # wait 10 minutes
  sleep 600
done
