import "server-only";
import { randomBytes } from "node:crypto";
import { db } from "@/db";
import { accounts, requests, properties } from "@/db/schema";
import { reference, safeAccount } from "@/lib/server";

export async function makeDemo() {
  return db.transaction(async tx => {
    const [account] = await tx.insert(accounts).values({ name: "Thandi Mokoena", email: `thandi.${randomBytes(4).toString("hex")}@example.test`, phone: "071 000 0124", isDemo: true }).returning();
    const sites = [
      { name: "Family home", type: "Residential", address: "24 Cedar Lane, Randburg", cameras: 4, notes: "Front entrance, driveway, and garden coverage." },
      { name: "Oakwood Studio", type: "Commercial", address: "8 Oakwood Road, Sandton", cameras: 8, notes: "Office entrance, reception, and perimeter monitoring." },
    ];
    await tx.insert(properties).values(sites.map(s => ({ ...s, accountId: account.id })));
    const day = (offset: number) => new Date(Date.now() + offset * 86400000).toISOString();
    const rows = [
      { service: "IP Camera Systems", status: "New", site: 0, days: -1, category: "Home", product: "", message: "Please quote for two extra IP cameras overlooking the driveway and side gate." },
      { service: "CCTV Camera Installation", status: "Scheduled", site: 1, days: -3, category: "Business", product: "", message: "Install and configure the new reception cameras. Please contact reception on arrival." },
      { service: "CCTV Maintenance & Repairs", status: "In review", site: 0, days: -5, category: "Home", product: "", message: "One garden camera has an intermittent connection. Please arrange a system health check." },
      { service: "Camera or product purchase", status: "New", site: 1, days: -6, category: "Business", product: "8-Channel PoE NVR Recorder", message: "We would like a quote for an NVR to support our growing camera system." },
      { service: "Office Network Infrastructure", status: "Completed", site: 1, days: -14, category: "Business", product: "", message: "Network rack, switch and cabling for our new studio." },
      { service: "Home Wi-Fi Setup", status: "Completed", site: 0, days: -23, category: "Home", product: "", message: "Improve Wi-Fi coverage in the back bedrooms and the garden office." },
    ];
    await tx.insert(requests).values(rows.map(r => ({ accountId: account.id, reference: reference(), name: account.name, email: account.email, phone: account.phone, service: r.service, customerCategory: r.category, productEnquiry: r.product, status: r.status, propertyType: sites[r.site].type, location: sites[r.site].address, message: r.message, createdAt: day(r.days), updatedAt: day(r.days), scheduledDate: r.status === "Scheduled" ? day(3).slice(0, 10) : null })));
    return safeAccount(account);
  });
}
