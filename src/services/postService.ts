import { eq } from "drizzle-orm";
import { db } from "../db";
import { type NewPost, posts } from "../db/schema";

export function createPost(post: NewPost) {
  return db.insert(posts).values(post).returning().get();
}

export function getPosts() {
  return db.select().from(posts).all();
}

export function getPostsByUser(userId: number) {
  return db.select().from(posts).where(eq(posts.userId, userId)).all();
}
