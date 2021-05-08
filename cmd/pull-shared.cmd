@echo off

@REM rimraf -rf "src/lib/ask-the-world-shared"
git subtree add --prefix src/lib/ask-the-world-shared https://gitlab.com/Karmello/ask-the-world-shared.git master --squash
