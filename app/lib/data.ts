import postgres from "postgres";

export type InvoiceStatus = "paid" | "pending";

export type Customer = {
  id: string;
  name: string;
  email: string;
  initial: string;
  tone: "violet" | "teal" | "amber" | "blue";
};

export type Invoice = {
  id: string;
  customerId: string;
  amount: number;
  status: InvoiceStatus;
  date: string;
};

export type RevenueMonth = { month: string; amount: number };
type InvoiceWithCustomer = Invoice & Pick<Customer, "name" | "email" | "initial" | "tone"> & {
  amountLabel: string;
  dateLabel: string;
};

const databaseUrl = process.env.POSTGRES_URL ?? process.env.DATABASE_URL ?? process.env.STORAGE_URL;
const sql = databaseUrl ? postgres(databaseUrl, { ssl: "require", max: 1 }) : null;

// Placeholder data keeps the UI usable before a database is connected.
const customers: Customer[] = [
  { id: "cus_01", name: "Olivia Martin", email: "olivia@example.com", initial: "O", tone: "violet" },
  { id: "cus_02", name: "Jackson Lee", email: "jackson@example.com", initial: "J", tone: "teal" },
  { id: "cus_03", name: "Isabella Nguyen", email: "isabella@example.com", initial: "I", tone: "amber" },
  { id: "cus_04", name: "William Kim", email: "william@example.com", initial: "W", tone: "blue" },
  { id: "cus_05", name: "Sofia Park", email: "sofia@example.com", initial: "S", tone: "violet" },
];

const invoices: Invoice[] = [
  { id: "INV-2048", customerId: "cus_01", amount: 199900, status: "paid", date: "2026-11-22" },
  { id: "INV-2047", customerId: "cus_02", amount: 79900, status: "pending", date: "2026-11-21" },
  { id: "INV-2046", customerId: "cus_03", amount: 125000, status: "paid", date: "2026-11-20" },
  { id: "INV-2045", customerId: "cus_04", amount: 48000, status: "paid", date: "2026-11-18" },
  { id: "INV-2044", customerId: "cus_01", amount: 62500, status: "pending", date: "2026-11-15" },
  { id: "INV-2043", customerId: "cus_05", amount: 92500, status: "paid", date: "2026-11-12" },
  { id: "INV-2042", customerId: "cus_02", amount: 148000, status: "paid", date: "2026-11-08" },
];

const revenue: RevenueMonth[] = [
  { month: "6월", amount: 623100 },
  { month: "7월", amount: 654300 },
  { month: "8월", amount: 712200 },
  { month: "9월", amount: 768000 },
  { month: "10월", amount: 748990 },
  { month: "11월", amount: 1016599 },
];

const money = (amount: number) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
}).format(amount / 100);

const dateLabel = (date: string | Date) => {
  const normalizedDate = date instanceof Date ? date.toISOString().slice(0, 10) : date;
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "Asia/Seoul",
  }).format(new Date(`${normalizedDate}T12:00:00`));
};

function attachCustomer(invoice: Invoice, customer: Customer): InvoiceWithCustomer {
  return {
    ...invoice,
    name: customer.name,
    email: customer.email,
    initial: customer.initial,
    tone: customer.tone,
    amountLabel: money(invoice.amount),
    dateLabel: dateLabel(invoice.date),
  };
}

async function queryInvoices(limit?: number): Promise<InvoiceWithCustomer[]> {
  if (!sql) return [];

  const rows = limit
    ? await sql`SELECT i.id, i.customer_id AS "customerId", i.amount, i.status, i.date,
        c.name, c.email, c.initial, c.tone
      FROM invoices i JOIN customers c ON c.id = i.customer_id
      ORDER BY i.date DESC LIMIT ${limit}`
    : await sql`SELECT i.id, i.customer_id AS "customerId", i.amount, i.status, i.date,
        c.name, c.email, c.initial, c.tone
      FROM invoices i JOIN customers c ON c.id = i.customer_id
      ORDER BY i.date DESC`;

  return rows.map((row) => attachCustomer({
    id: String(row.id),
    customerId: String(row.customerId),
    amount: Number(row.amount),
    status: row.status as InvoiceStatus,
    date: row.date instanceof Date ? row.date.toISOString().slice(0, 10) : String(row.date),
  }, {
    id: String(row.customerId),
    name: String(row.name),
    email: String(row.email),
    initial: String(row.initial),
    tone: String(row.tone) as Customer["tone"],
  }));
}

export async function fetchRevenue(): Promise<RevenueMonth[]> {
  if (sql) {
    const rows = await sql`SELECT month, amount FROM revenue ORDER BY sort_order`;
    return rows.map((row) => ({ month: String(row.month), amount: Number(row.amount) }));
  }
  return revenue;
}

export async function fetchLatestInvoices(limit: number = 5): Promise<InvoiceWithCustomer[]> {
  if (sql) return queryInvoices(limit);
  return [...invoices]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit)
    .map((invoice) => {
      const customer = customers.find((item) => item.id === invoice.customerId);
      if (!customer) throw new Error(`Customer ${invoice.customerId} was not found.`);
      return attachCustomer(invoice, customer);
    });
}

export async function fetchInvoices(): Promise<InvoiceWithCustomer[]> {
  if (sql) return queryInvoices();
  return [...invoices]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((invoice) => {
      const customer = customers.find((item) => item.id === invoice.customerId);
      if (!customer) throw new Error(`Customer ${invoice.customerId} was not found.`);
      return attachCustomer(invoice, customer);
    });
}

export async function fetchCustomers() {
  if (sql) {
    const rows = await sql`SELECT c.id, c.name, c.email, c.initial, c.tone,
      COUNT(i.id)::int AS "invoiceCount", COALESCE(SUM(i.amount), 0)::int AS total
      FROM customers c LEFT JOIN invoices i ON i.customer_id = c.id
      GROUP BY c.id ORDER BY c.name`;
    return rows.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      email: String(row.email),
      initial: String(row.initial),
      tone: String(row.tone) as Customer["tone"],
      invoiceCount: Number(row.invoiceCount),
      totalLabel: money(Number(row.total)),
    }));
  }

  return customers.map((customer) => {
    const customerInvoices = invoices.filter((invoice) => invoice.customerId === customer.id);
    const total = customerInvoices.reduce((sum, invoice) => sum + invoice.amount, 0);
    return { ...customer, invoiceCount: customerInvoices.length, totalLabel: money(total) };
  });
}

export async function fetchCardData() {
  if (sql) {
    const [row] = await sql`SELECT
      (SELECT COALESCE(SUM(amount), 0)::int FROM revenue) AS "paidRevenue",
      (SELECT COALESCE(SUM(amount), 0)::int FROM invoices WHERE status = 'pending') AS "pendingAmount",
      (SELECT COUNT(*)::int FROM invoices) AS "invoiceCount",
      (SELECT COUNT(*)::int FROM customers) AS "customerCount",
      (SELECT COUNT(*)::int FROM invoices WHERE status = 'pending') AS "pendingCount"`;
    return {
      paidRevenue: money(Number(row.paidRevenue)),
      pendingAmount: money(Number(row.pendingAmount)),
      invoiceCount: Number(row.invoiceCount),
      customerCount: Number(row.customerCount),
      pendingCount: Number(row.pendingCount),
    };
  }

  const pendingInvoices = invoices.filter((invoice) => invoice.status === "pending");
  const paidRevenue = revenue.reduce((sum, item) => sum + item.amount, 0);
  const pendingAmount = pendingInvoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  return {
    paidRevenue: money(paidRevenue),
    pendingAmount: money(pendingAmount),
    invoiceCount: invoices.length,
    customerCount: customers.length,
    pendingCount: pendingInvoices.length,
  };
}
