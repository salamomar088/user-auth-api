import { createClient } from "redis";
import { logger } from "./loggerService.js";

const redisClient = createClient({
  url: "redis://user-auth-redis:6379",
});
redisClient.on("connect", () => {
  logger.info("connected to redis");
});

redisClient.on("error", (err) => {
  logger.error("redis error: " + err.message);
});
await redisClient.connect();
export default redisClient;
