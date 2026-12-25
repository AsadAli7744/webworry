/**
 * Keeps quote requests in the PostgreSQL database at DATABASE_URL.
 * The table is created on first use, so there is nothing to set up by hand.
 */
let pool;
let ready;

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

async function connect() {
  if (!pool) {
    const { default: pg } = await import("pg");
    const url = process.env.DATABASE_URL;
    pool = new pg.Pool({
      connectionString: url,
      max: 5,
      connectionTimeoutMillis: 5000,
      query_timeout: 8000,
      // Railway's public database address uses its own certificate.
      // Its private address (*.railway.internal) doesn't need one.
      ...(/\.rlwy\.net$/.test(new URL(url).hostname) && {
        ssl: { rejectUnauthorized: false },
      }),
    });
    pool.on("error", (error) => console.error("Database:", error.message));
  }
  ready ??= pool.query(`
    CREATE TABLE IF NOT EXISTS website_quote_requests (
      id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      created_at timestamptz NOT NULL DEFAULT now(),
      name text NOT NULL,
      contact text NOT NULL,
      business_type text NOT NULL,
      package text NOT NULL,
      message text NOT NULL
    )`);
  try {
    await ready;
  } catch (error) {
    ready = undefined; // Try again with the next request.
    throw error;
  }
  return pool;
}

export async function saveQuote({ name, reach, type, plan, message }) {
  await (
    await connect()
  ).query(
    `INSERT INTO website_quote_requests (name, contact, business_type, package, message)
     VALUES ($1, $2, $3, $4, $5)`,
    [name, reach, type, plan, message],
  );
}

/** One page of requests, newest first. */
export async function listQuotes(page, perPage) {
  const db = await connect();
  const count = await db.query(
    "SELECT count(*)::int AS total FROM website_quote_requests",
  );
  const { rows } = await db.query(
    `SELECT id, created_at, name, contact, business_type, package, message
     FROM website_quote_requests ORDER BY id DESC LIMIT $1 OFFSET $2`,
    [perPage, (page - 1) * perPage],
  );
  return { total: count.rows[0].total, rows };
}

export async function deleteQuote(id) {
  await (
    await connect()
  ).query("DELETE FROM website_quote_requests WHERE id = $1", [id]);
}

export async function closeDatabase() {
  await pool?.end();
  pool = ready = undefined;
}
