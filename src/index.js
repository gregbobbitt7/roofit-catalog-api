import { Client } from "@neondatabase/serverless";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({ ok: true, service: "roofit-catalog-api" });
    }

    const client = new Client(env.DATABASE_URL);

    try {
      await client.connect();
      const { rows } = await client.query(
        "select now() as server_time, current_database() as db"
      );

      return Response.json({
        ok: true,
        db: rows[0],
      });
    } catch (err) {
      return Response.json(
        {
          ok: false,
          error: err.message,
        },
        { status: 500 }
      );
    } finally {
      await client.end();
    }
  },
};
