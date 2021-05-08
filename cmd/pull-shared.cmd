@echo off

call rimraf -rf "src/lib/ask-the-world-shared"

call git subtree add --prefix src/lib/ask-the-world-shared https://gitlab.com/Karmello/ask-the-world-shared.git master --squash
