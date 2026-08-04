FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000
ENV RABBITMQ_URL=amqp://rabbitmq:5672

CMD ["npm", "run", "start:prod"]
