// Local dev server: node server.mjs
import { serve } from "@hono/node-server";
import app from "./app.mjs";

const PORT = Number(process.env.PORT || 4242);
serve({ fetch: app.fetch, port: PORT }, () => {
  console.log(`Libur Indonesia listening on :${PORT}`);
});
