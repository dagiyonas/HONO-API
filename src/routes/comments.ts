import { Hono } from "hono";
import {
  createComment,
  getComments,
  getCommentsByPost
} from "../services/commentService";

const commentsRoutes = new Hono();

commentsRoutes.post("/", async (c) => {
  const body = await c.req.json();

  const comment = createComment({
    content: body.content,
    postId: Number(body.postId)
  });

  return c.json(comment, 201);
});

commentsRoutes.get("/", (c) => {
  return c.json(getComments());
});

commentsRoutes.get("/post/:postId", (c) => {
  const postId = Number(c.req.param("postId"));

  if (Number.isNaN(postId)) {
    return c.json({ error: "Invalid postId" }, 400);
  }

  return c.json(getCommentsByPost(postId));
});

export default commentsRoutes;
