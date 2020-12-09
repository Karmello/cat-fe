#!/bin/bash
cd /home/ubuntu/ask-the-world-fe

if [ "$APPLICATION_NAME" == "ask-the-world-fe-feature" ]
then
  pm2 startOrReload ecosystem.config.js --env feature
else
  pm2 startOrReload ecosystem.config.js
fi
