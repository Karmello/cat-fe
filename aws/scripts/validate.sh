#!/bin/bash
PID=`pm2 pid hello`
[-z '$PID'] && exit 1 || exit 0
