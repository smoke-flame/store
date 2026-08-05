import { addAliases } from "module-alias";
import { join } from "path";
import { NestFactory } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import { AppModule } from "./app.module";
import { createKafkaOptions } from "@modules/kafka/kafka.constants";
import {
  createRmqOptions,
  RABBITMQ_EMAIL_QUEUE,
  RABBITMQ_ORDER_CREATED_QUEUE,
} from "@modules/rabbitmq/rabbitmq.constants";

addAliases({
  "@shared": __dirname + "/shared",
  "@modules": __dirname + "/modules",
  "@libs": __dirname + "/libs",
});

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(join(__dirname, "..", "public"));

  app.connectMicroservice(createRmqOptions(RABBITMQ_EMAIL_QUEUE, false));
  app.connectMicroservice(createRmqOptions(RABBITMQ_ORDER_CREATED_QUEUE, false));

  if (process.env.KAFKA_ENABLED === "true") {
    app.connectMicroservice(createKafkaOptions());
  }

  await app.startAllMicroservices();
  await app.listen(3000);
  console.log("Application is running on: http://localhost:3000");
}

bootstrap();
