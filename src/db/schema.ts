import { pgTable, uuid, varchar, text, timestamp, boolean, integer, date, index } from "drizzle-orm/pg-core";

export const accounts = pgTable("vs_accounts", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 254 }).notNull().unique(),
  phone: varchar("phone", { length: 32 }).notNull().default(""),
  passwordHash: text("password_hash"),
  role: varchar("role", { length: 16 }).notNull().default("client"),
  isDemo: boolean("is_demo").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).defaultNow().notNull(),
});

export const sessions = pgTable("vs_sessions", {
  tokenHash: varchar("token_hash", { length: 64 }).primaryKey(),
  accountId: uuid("account_id").notNull().references(() => accounts.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
}, t => [index("vs_session_account_idx").on(t.accountId)]);

export const requests = pgTable("vs_service_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  reference: varchar("reference", { length: 20 }).notNull().unique(),
  accountId: uuid("account_id").references(() => accounts.id, { onDelete: "set null" }),
  guestHash: varchar("guest_hash", { length: 64 }),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  phone: varchar("phone", { length: 32 }).notNull(),
  service: varchar("service", { length: 80 }).notNull(),
  customerCategory: varchar("customer_category", { length: 16 }).notNull().default("Home"),
  productEnquiry: varchar("product_enquiry", { length: 160 }).notNull().default(""),
  propertyType: varchar("property_type", { length: 24 }).notNull(),
  location: varchar("location", { length: 200 }).notNull().default(""),
  message: text("message").notNull().default(""),
  status: varchar("status", { length: 24 }).notNull().default("New"),
  scheduledDate: date("scheduled_date"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" }).defaultNow().notNull(),
}, t => [index("vs_request_account_idx").on(t.accountId), index("vs_request_guest_idx").on(t.guestHash)]);

export const properties = pgTable("vs_properties", {
  id: uuid("id").defaultRandom().primaryKey(),
  accountId: uuid("account_id").notNull().references(() => accounts.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 100 }).notNull(),
  type: varchar("type", { length: 24 }).notNull(),
  address: varchar("address", { length: 200 }).notNull(),
  cameras: integer("cameras").notNull().default(0),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).defaultNow().notNull(),
}, t => [index("vs_property_account_idx").on(t.accountId)]);

export const products = pgTable("vs_products", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  category: varchar("category", { length: 40 }).notNull(),
  description: text("description").notNull().default(""),
  priceCents: integer("price_cents"),
  imageUrl: varchar("image_url", { length: 500 }).notNull().default(""),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "string" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "string" }).defaultNow().notNull(),
}, t => [index("vs_product_category_idx").on(t.category)]);

export const meta = pgTable("vs_meta", {
  key: varchar("key", { length: 60 }).primaryKey(),
  value: text("value").notNull(),
});
