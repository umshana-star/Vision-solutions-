import type { accounts, products, properties, requests } from "@/db/schema";
export type Account = Pick<typeof accounts.$inferSelect, "id" | "name" | "email" | "phone" | "role" | "isDemo">;
export type ServiceRequest = Omit<typeof requests.$inferSelect, "accountId" | "guestHash">;
export type Property = Omit<typeof properties.$inferSelect, "accountId">;
export type Product = typeof products.$inferSelect;
export type RequestInput = Pick<ServiceRequest, "name" | "email" | "phone" | "service" | "propertyType" | "customerCategory" | "productEnquiry" | "location" | "message"> & { status?: string; scheduledDate?: string | null };
export type PropertyInput = Pick<Property, "name" | "type" | "address" | "cameras" | "notes">;
export type ProductInput = Pick<Product, "name" | "category" | "description" | "priceCents" | "imageUrl" | "featured" | "published">;
export type PortalView = "overview" | "requests" | "properties" | "products" | "account";
