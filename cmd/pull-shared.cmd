@echo off

call rimraf -rf "src/lib/atw-shared"

call git subtree add --prefix src/lib/atw-shared https://gitlab.com/Karmello/ask-the-world-shared.git master --squash
