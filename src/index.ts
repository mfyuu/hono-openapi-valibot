import { vValidator } from "@hono/valibot-validator";
import { Hono } from "hono";
import { number, object, string } from "valibot";

const schema = object({
  name: string(),
  age: number(),
});

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});
app.post("/author", vValidator("json", schema), (c) => {
  const data = c.req.valid("json");
  return c.json({
    success: true,
    message: `${data.name} is ${data.age}`,
  });
});

export default app;
