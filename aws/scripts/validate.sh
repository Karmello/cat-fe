#!/bin/bash
PID=`pm2 pid ask-the-world-fe`
$PID && exit 1 || exit 0
