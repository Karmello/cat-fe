#!/bin/bash
PID=`pm2 pid hello`
$PID && exit 1 || exit 0
