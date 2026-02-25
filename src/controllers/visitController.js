import redisClient from "../services/redisService.js";

export const trackVisit = async (req, res) => {
  try {
    const ip =
      req.headers["x-forwarded-for"] || req.ip || req.connection.remoteAddress;

    const key = `visit:${ip}`;
    let visits = await redisClient.incr(key);

    if (visits === 1) {
      await redisClient.expire(key, 86400);
    }

    const day = new Date().toISOString().slice(0, 10);
    const dailyKey = `visits:day:${day}`;

    const dailyTotal = await redisClient.incr(dailyKey);

    if (dailyTotal === 1) {
      await redisClient.expire(dailyKey, 86400 * 8);
    }

    const ttl = await redisClient.ttl(key);

    return res.json({
      ip,
      visits,
      expires_in_seconds: ttl,
      day,
      dailyTotal,
    });
  } catch (err) {
    return res.status(500).json({ status: 500, message: err.message });
  }
};
