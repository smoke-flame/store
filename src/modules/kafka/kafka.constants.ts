import { KafkaOptions, Transport } from "@nestjs/microservices";

export const KAFKA_CLIENT = "KAFKA_CLIENT";
export const TOPICS = {
  MESSAGE_CREATED: "message.created",
  MESSAGE_METRICS: "message.metrics",
};

export const DEFAULT_KAFKA_BROKERS = ["kafka:9092"];

export function createKafkaOptions(): KafkaOptions {
  return {
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId: process.env.KAFKA_CLIENT_ID ?? "nest-empty-project",
        brokers: (
          process.env.KAFKA_BROKERS ?? DEFAULT_KAFKA_BROKERS.join(",")
        ).split(","),
      },
      consumer: {
        groupId: process.env.KAFKA_CONSUMER_GROUP ?? "nest-empty-project",
      },
    },
  };
}
