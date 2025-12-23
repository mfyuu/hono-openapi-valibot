import { swaggerUI } from "@hono/swagger-ui";
import { Hono } from "hono";
import {
  describeRoute,
  resolver,
  validator as vValidator,
  openAPIRouteHandler,
} from "hono-openapi";
import * as v from "valibot";

const querySchema = v.object({
  name: v.optional(v.string()),
});

const responseSchema = v.string();

const app = new Hono();

app.get(
  "/",
  describeRoute({
    description: "Say hello to the user",
    responses: {
      200: {
        description: "Successful response",
        content: {
          "text/plain": { schema: resolver(responseSchema) },
        },
      },
    },
  }),
  vValidator("query", querySchema),
  (c) => {
    const query = c.req.valid("query");
    return c.text(`Hello ${query?.name ?? "Hono"}!`);
  },
);

app.get(
  "/openapi",
  openAPIRouteHandler(app, {
    documentation: {
      info: {
        title: "Hono API",
        version: "1.0.0",
        description: "Greeting API",
      },
      // optional(?)
      servers: [{ url: "http://localhost:8787", description: "Local Server" }],
    },
  }),
);

app.get("/ui", swaggerUI({ url: "/openapi" }));

export default app;
