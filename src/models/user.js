import fs from "fs";
import path from "path";
const usersFile = path.join("storage", "users.json");

export default class User {
  constructor(name, email, password, profileImage = null) {
    this.id = Date.now().toString();
    this.name = name;
    this.email = email;
    this.password = password;
    this.profileImage = profileImage;
  }
  static getAllUsers() {
    const data = fs.existsSync(usersFile)
      ? fs.readFileSync(usersFile, "utf8")
      : "[]";
    return JSON.parse(data);
  }
  save() {
    const users = User.getAllUsers();
    users.push(this);
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  }
  static findByEmail(email) {
    const users = User.getAllUsers();
    return users.find((user) => user.email === email);
  }
  static findById(id) {
    const users = User.getAllUsers();
    return users.find((user) => user.id === id);
  }
}
