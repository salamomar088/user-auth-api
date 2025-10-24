import mysql from "mysql2/promise";
import { configdb } from "../config/configdb.js";
export const db = await mysql.createConnection(configdb);
