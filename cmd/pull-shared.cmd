@echo off

rimraf -rf "src/lib"
git subtree add --prefix src/lib/ask-the-world-shared https://gitlab.com/Karmello/ask-the-world-shared.git master --squash
