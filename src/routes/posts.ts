import { Hono } from "hono";
import { createPost, getPosts, getPostsByUser } from "../services/postService";

const postsRoutes = new Hono();

postsRoutes.post("/", async (c) => {
  const body = await c.req.json();

  const post = createPost({
    title: body.title,
    content: body.content,
    userId: Number(body.userId)
  });

  return c.json(post, 201);
});

postsRoutes.get("/", (c) => {
  return c.json(getPosts());
});

postsRoutes.get("/user/:userId", (c) => {
  const userId = Number(c.req.param("userId"));

  if (Number.isNaN(userId)) {
    return c.json({ error: "Invalid userId" }, 400);
  }

  return c.json(getPostsByUser(userId));
});

export default postsRoutes;
