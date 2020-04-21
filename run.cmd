@echo off
setlocal ENABLEDELAYEDEXPANSION

if %1 == local (
  cmd /c "yarn start-server" -new_console:t:"server"
  cmd /c "yarn start-client" -new_console:t:"client"
  goto:end
)

:end
