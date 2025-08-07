import db from "./db";
import { hashUserPassword } from "./hash";

export function createUser(email, plainPassword) {
  const hashedPassword = hashUserPassword(plainPassword);

  try {
    const result = db
      .prepare("INSERT INTO users (email, password) VALUES (?, ?)")
      .run(email, hashedPassword);

    return result.lastInsertRowid;
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT_UNIQUE") {
      throw { code: "SQLITE_CONSTRAINT_UNIQUE" };
    }
    throw err;
  }
}

export async function getUserByEmail(email) {
  const result = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email);

  return result;
}
