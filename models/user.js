import { db } from "./db.js";
export default class User {
  static async findByEmail(email) {
    const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    return rows[0];
  }
  static async findById(id) {
    const [rows] = await db.execute("SELECT * FROM users WHERE id = ?", [id]);
    return rows[0];
  }
  static async save({ name, email, password, profileImage }) {
    await db.execute("CALL RegisterUser(?, ?, ?, ?)", [
      name,
      email,
      password,
      profileImage,
    ]);
  }
  static async getAll({
    name = null,
    created_after = null,
    limit = null,
  } = {}) {
    const [rows] = await db.execute("CALL GetAllUsers(?, ?, ?)", [
      name,
      created_after,
      limit,
    ]);
    return rows[0];
  }
  static async logAction(userId, action) {
    await db.execute("INSERT INTO user_log (user_id, action) VALUES (?, ?)", [
      userId,
      action,
    ]);
  }
}
