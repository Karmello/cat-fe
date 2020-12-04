#!/bin/bash
cd /home/ubuntu/ask-the-world-fe

if [ "$APPLICATION_NAME" == "ask-the-world-fe-feature" ]
then
  pm2 start --env feature
else
  pm2 start
fi
