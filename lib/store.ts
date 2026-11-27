import { randomBytes, timingSafeEqual } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import type { Customer, Enquiry, Order, OrderItem } from "./types";

type Store = {
  orders: Order[];
  enquiries: Enquiry[];
};

const file = path.join(process.cwd(), "data", "store.json");

let chain: Promise<unknown> = Promise.resolve();

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = chain.then(fn, fn);
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function read(): Promise<Store> {
  try {
    const raw = await fs.readFile(file, "utf8");
    const parsed = JSON.parse(raw) as Store;
    return {
      orders: parsed.orders ?? [],
      enquiries: parsed.enquiries ?? [],
    };
  } catch {
    return { orders: [], enquiries: [] };
  }
}

async function write(store: Store) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(store, null, 2));
}

export function newId(prefix: string) {
  return `${prefix}-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export function paymentsConfigured() {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export function adminOk(given: string | null) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function saveOrder(order: Order) {
  return withLock(async () => {
    const store = await read();
    store.orders.unshift(order);
    await write(store);
    return order;
  });
}

export function updateOrder(id: string, patch: (order: Order) => Order) {
  return withLock(async () => {
    const store = await read();
    const index = store.orders.findIndex((order) => order.id === id);
    if (index === -1) return null;
    store.orders[index] = patch(store.orders[index]);
    await write(store);
    return store.orders[index];
  });
}

export async function getOrder(id: string) {
  const store = await read();
  return store.orders.find((order) => order.id === id) ?? null;
}

export function saveEnquiry(input: Omit<Enquiry, "id" | "createdAt">) {
  return withLock(async () => {
    const store = await read();
    const enquiry: Enquiry = {
      ...input,
      id: newId("EN"),
      createdAt: new Date().toISOString(),
    };
    store.enquiries.unshift(enquiry);
    await write(store);
    return enquiry;
  });
}

export async function readDesk() {
  return read();
}

export function cleanText(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function parseCustomer(body: Record<string, unknown>): Customer | string {
  const customer: Customer = {
    name: cleanText(body.name, 80),
    phone: cleanText(body.phone, 15).replace(/\s/g, ""),
    email: cleanText(body.email, 120),
    line1: cleanText(body.line1, 160),
    line2: cleanText(body.line2, 160),
    city: cleanText(body.city, 60),
    state: cleanText(body.state, 40),
    pincode: cleanText(body.pincode, 6),
    note: cleanText(body.note, 500),
  };

  if (customer.name.length < 2) return "Add the name for the parcel.";
  if (!/^[6-9]\d{9}$/.test(customer.phone)) return "Add a 10-digit Indian mobile number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return "Add an email for the receipt.";
  if (customer.line1.length < 5) return "Add the address line.";
  if (customer.city.length < 2) return "Add the city.";
  if (!customer.state) return "Choose a state.";
  if (!/^\d{6}$/.test(customer.pincode)) return "Add a 6-digit PIN code.";
  return customer;
}

export function parseItems(body: unknown): { slug: string; qty: number }[] | string {
  if (!body || typeof body !== "object" || !Array.isArray((body as { items?: unknown }).items)) {
    return "The cart is empty.";
  }
  const items = (body as { items: unknown[] }).items;
  if (items.length === 0 || items.length > 8) return "Choose between one and eight pieces.";
  const parsed: { slug: string; qty: number }[] = [];
  for (const item of items) {
    if (!item || typeof item !== "object") return "A cart line is invalid.";
    const slug = cleanText((item as { slug?: unknown }).slug, 80);
    const qty = Number((item as { qty?: unknown }).qty);
    if (!slug || !Number.isInteger(qty) || qty < 1 || qty > 5) {
      return "Each piece can be ordered in a quantity from 1 to 5.";
    }
    parsed.push({ slug, qty });
  }
  return parsed;
}

export type { OrderItem };
