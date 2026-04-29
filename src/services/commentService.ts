import { eq } from "drizzle-orm";
import { db } from "../db";
import { comments, type NewComment } from "../db/schema";

export function createComment(comment: NewComment) {
  return db.insert(comments).values(comment).returning().get();
}

export function getComments() {
  return db.select().from(comments).all();
}

export function getCommentsByPost(postId: number) {
  return db.select().from(comments).where(eq(comments.postId, postId)).all();
}
