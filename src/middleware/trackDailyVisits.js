import redisClient from "../services/redisService.js";

export const trackDailyVisits = async (req, res, next) => {
  try {
    const day = new Date().toISOString().slice(0, 10);
    const dailyKey = `visits:day:${day}`;

    const dailyTotal = await redisClient.incr(dailyKey);

    if (dailyTotal === 1) {
      await redisClient.expire(dailyKey, 86400 * 8);
    }
  } catch (err) {}

  next();
};
