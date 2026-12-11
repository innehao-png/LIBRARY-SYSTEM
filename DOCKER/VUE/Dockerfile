FROM node:24.12.0-alpine

WORKDIR /app

COPY DOCKER/VUE/*.sh /usr/local/bin/

COPY FRONTEND /app

RUN chmod +x /usr/local/bin/*.sh

EXPOSE 5173
