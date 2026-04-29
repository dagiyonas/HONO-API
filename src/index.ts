import { serve } from "@hono/node-server";
import { Hono } from "hono";
import commentsRoutes from "./routes/comments";
import postsRoutes from "./routes/posts";
import usersRoutes from "./routes/users";

const app = new Hono();

app.get("/", (c) => {
  return c.json({ message: "Hono API is running" });
});

app.route("/users", usersRoutes);
app.route("/posts", postsRoutes);
app.route("/comments", commentsRoutes);

const port = Number(process.env.PORT ?? 3000);

serve({
  fetch: app.fetch,
  port
});

console.log(`Server is running on http://localhost:${port}`);

export default app;
