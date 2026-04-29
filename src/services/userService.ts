import { db } from "../db";
import { type NewUser, users } from "../db/schema";

export function createUser(user: NewUser) {
  return db.insert(users).values(user).returning().get();
}

export function getUsers() {
  return db.select().from(users).all();
}
