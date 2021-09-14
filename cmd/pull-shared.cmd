@echo off

call git subtree add --prefix src/lib/temp https://gitlab.com/Karmello/ask-the-world-shared.git master --squash

@REM call rimraf -rf "src/lib/atw-shared"
@REM call xcopy  "src/lib/temp/src" "src/lib/atw-shared" /e /i /h
@REM call rimraf -rf "src/lib/temp"
@REM call rimraf -rf "src/lib/atw-shared/**/spec.ts"
