FROM node:16

WORKDIR /usr/src/app

COPY certs certs 
COPY apps/ask-the-world-fe/package.json .
COPY apps/ask-the-world-fe/yarn.lock .
COPY apps/ask-the-world-fe/nodemon.json .
COPY apps/ask-the-world-fe/tsconfig.json .
COPY apps/ask-the-world-fe/env env

RUN yarn
