@echo off
setlocal ENABLEDELAYEDEXPANSION

if %1 == local (
  cmd /k "yarn start-server" -new_console:t:"server"
  cmd /k "yarn start-client" -new_console:t:"client"
  goto:end
)

:end
