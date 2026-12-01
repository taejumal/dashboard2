import postgres from "postgres";

const databaseUrl = process.env.POSTGRES_URL ?? process.env.DATABASE_URL ?? process.env.STORAGE_URL;
if (!databaseUrl) {
  throw new Error("POSTGRES_URL or DATABASE_URL is missing. Add your database connection string to .env.local first.");
}

const sql = postgres(databaseUrl, { ssl: "require", max: 1 });

const customers = [
  ["cus_01", "Olivia Martin", "olivia@example.com", "O", "violet"],
  ["cus_02", "Jackson Lee", "jackson@example.com", "J", "teal"],
  ["cus_03", "Isabella Nguyen", "isabella@example.com", "I", "amber"],
  ["cus_04", "William Kim", "william@example.com", "W", "blue"],
  ["cus_05", "Sofia Park", "sofia@example.com", "S", "violet"],
];

const invoices = [
  ["INV-2048", "cus_01", 199900, "paid", "2026-11-22"],
  ["INV-2047", "cus_02", 79900, "pending", "2026-11-21"],
  ["INV-2046", "cus_03", 125000, "paid", "2026-11-20"],
  ["INV-2045", "cus_04", 48000, "paid", "2026-11-18"],
  ["INV-2044", "cus_01", 62500, "pending", "2026-11-15"],
  ["INV-2043", "cus_05", 92500, "paid", "2026-11-12"],
  ["INV-2042", "cus_02", 148000, "paid", "2026-11-08"],
];

const revenue = [
  ["6월", 623100, 1], ["7월", 654300, 2], ["8월", 712200, 3],
  ["9월", 768000, 4], ["10월", 748990, 5], ["11월", 1016599, 6],
];

try {
  await sql.begin(async (transaction) => {
    await transaction`CREATE TABLE IF NOT EXISTS customers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      initial TEXT NOT NULL,
      tone TEXT NOT NULL
    )`;
    await transaction`CREATE TABLE IF NOT EXISTS invoices (
      id TEXT PRIMARY KEY,
      customer_id TEXT NOT NULL REFERENCES customers(id),
      amount INTEGER NOT NULL CHECK (amount >= 0),
      status TEXT NOT NULL CHECK (status IN ('paid', 'pending')),
      date DATE NOT NULL
    )`;
    await transaction`CREATE TABLE IF NOT EXISTS revenue (
      month TEXT PRIMARY KEY,
      amount INTEGER NOT NULL CHECK (amount >= 0),
      sort_order SMALLINT NOT NULL UNIQUE
    )`;

    for (const [id, name, email, initial, tone] of customers) {
      await transaction`INSERT INTO customers (id, name, email, initial, tone)
        VALUES (${id}, ${name}, ${email}, ${initial}, ${tone})
        ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, email = EXCLUDED.email,
          initial = EXCLUDED.initial, tone = EXCLUDED.tone`;
    }
    for (const [id, customerId, amount, status, date] of invoices) {
      await transaction`INSERT INTO invoices (id, customer_id, amount, status, date)
        VALUES (${id}, ${customerId}, ${amount}, ${status}, ${date})
        ON CONFLICT (id) DO UPDATE SET customer_id = EXCLUDED.customer_id,
          amount = EXCLUDED.amount, status = EXCLUDED.status, date = EXCLUDED.date`;
    }
    for (const [month, amount, sortOrder] of revenue) {
      await transaction`INSERT INTO revenue (month, amount, sort_order)
        VALUES (${month}, ${amount}, ${sortOrder})
        ON CONFLICT (month) DO UPDATE SET amount = EXCLUDED.amount, sort_order = EXCLUDED.sort_order`;
    }
  });

  console.log("Database tables are ready and demo data has been seeded.");
} finally {
  await sql.end();
}
