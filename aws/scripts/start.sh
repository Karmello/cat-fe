#!/bin/bash
cd /home/ubuntu/ask-the-world-fe

if [ "$APPLICATION_NAME" == "ask-the-world-fe-feature" ]
then
  sudo pm2 start ecosystem.config.js --env feature
else
  sudo pm2 start ecosystem.config.js
fi

sudo pm2 save
