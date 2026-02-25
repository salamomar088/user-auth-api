import { db } from "../models/db.js";
import redisClient from "../services/redisService.js";

export const getTotalUsers = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT COUNT(*) AS totalUsers FROM users");
    const totalUsers = rows[0]?.totalUsers ?? 0;

    return res.status(200).json({
      status: 200,
      totalUsers,
    });
  } catch (err) {
    req.logger?.error(`getTotalUsers error: ${err.message}`);
    return res.status(500).json({ status: 500, message: err.message });
  }
};
export const getRegistrationsLast7Days = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT DATE(created_at) AS day, COUNT(*) AS count
      FROM users
      WHERE created_at >= (CURDATE() - INTERVAL 6 DAY)
      GROUP BY DATE(created_at)
      ORDER BY day ASC
    `);

    const map = new Map(
      rows.map((r) => [r.day.toISOString().slice(0, 10), Number(r.count)])
    );

    const labels = [];
    const counts = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);

      const yyyyMmDd = d.toISOString().slice(0, 10); // YYYY-MM-DD
      const mmDd = d.toISOString().slice(5, 10); // MM-DD

      labels.push(mmDd);
      counts.push(map.get(yyyyMmDd) ?? 0);
    }

    return res.status(200).json({
      status: 200,
      last7DaysLabels: labels,
      registrationsLast7Days: counts,
    });
  } catch (err) {
    req.logger?.error(`getRegistrationsLast7Days error: ${err.message}`);
    return res.status(500).json({ status: 500, message: err.message });
  }
};
export const getVisitsLast7Days = async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const todayKey = `visits:day:${today}`;

    const todayTotal = await redisClient.incr(todayKey);
    if (todayTotal === 1) {
      await redisClient.expire(todayKey, 86400 * 8);
    }

    const categories = [];
    const keys = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);

      const yyyyMmDd = d.toISOString().slice(0, 10);
      const mmDd = d.toISOString().slice(5, 10);

      categories.push(mmDd);
      keys.push(`visits:day:${yyyyMmDd}`);
    }

    let values;

    if (typeof redisClient.mGet === "function") {
      values = await redisClient.mGet(keys);
    } else {
      const multi = redisClient.multi();
      keys.forEach((k) => multi.get(k));
      const execRes = await multi.exec();
      values = execRes.map((v) => (Array.isArray(v) ? v[1] : v));
    }

    const data = values.map((v) => Number(v ?? 0));

    return res.status(200).json({
      status: 200,
      categories,
      series: [{ name: "Visits", data }],
    });
  } catch (err) {
    req.logger?.error(`getVisitsLast7Days error: ${err.message}`);
    return res.status(500).json({ status: 500, message: err.message });
  }
};
export const getUsersThisWeek = async (req, res) => {
  try {
    const [weekRows] = await db.execute(
      "SELECT COUNT(*) AS usersThisWeek FROM users WHERE created_at >= (NOW() - INTERVAL 7 DAY)"
    );

    const usersThisWeek = Number(weekRows[0]?.usersThisWeek ?? 0);

    return res.status(200).json({
      status: 200,
      usersThisWeek,
    });
  } catch (err) {
    req.logger?.error(`getUsersThisWeek error: ${err.message}`);
    return res.status(500).json({ status: 500, message: err.message });
  }
};

export const getUsersThisMonth = async (req, res) => {
  try {
    const [monthRows] = await db.execute(
      "SELECT COUNT(*) AS usersThisMonth FROM users WHERE created_at >= (NOW() - INTERVAL 1 MONTH)"
    );

    const usersThisMonth = Number(monthRows[0]?.usersThisMonth ?? 0);

    return res.status(200).json({
      status: 200,
      usersThisMonth,
    });
  } catch (err) {
    req.logger?.error(`getUsersThisMonth error: ${err.message}`);
    return res.status(500).json({ status: 500, message: err.message });
  }
};
