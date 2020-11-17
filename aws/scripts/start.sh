#!/bin/bash
cd ~/home/ubuntu/ask-the-world-dev
PORT=8000 NODE_ENV=production REACT_APP_ENV=remote-dev node server/index.js
