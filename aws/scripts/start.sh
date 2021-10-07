#!/bin/bash
cd /home/ubuntu/ask-the-world-fe

if [ "$APPLICATION_NAME" == "ask-the-world-fe-feature" ]
then
  sudo pm2 start ecosystem.config.js --env feature
elif [ "$APPLICATION_NAME" == "ask-the-world-fe-master" ]
then
  sudo pm2 start ecosystem.config.js --env master
elif [ "$APPLICATION_NAME" == "ask-the-world-fe-uat" ]
then
  sudo pm2 start ecosystem.config.js --env uat
else 
  sudo pm2 start ecosystem.config.js --env prod
fi

sudo pm2 save
