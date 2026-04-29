import { Hono } from "hono";
import { createUser, getUsers } from "../services/userService";

const usersRoutes = new Hono();

usersRoutes.post("/", async (c) => {
  const body = await c.req.json();

  const user = createUser({
    name: body.name,
    email: body.email
  });

  return c.json(user, 201);
});

usersRoutes.get("/", (c) => {
  return c.json(getUsers());
});

export default usersRoutes;
