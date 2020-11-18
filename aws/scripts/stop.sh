#!/bin/bash
cd /home/ubuntu/ask-the-world-fe
pm2 delete ask-the-world-fe || exit 0
