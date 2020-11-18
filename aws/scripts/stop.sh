#!/bin/bash
PID=`pm2 pid ask-the-world-fe`
$PID && pm2 stop $PID  || exit 0
