export const business = {
  name: "Vision Solutions", owner: "Andile Phadazee Hlatshwayo", ownerRole: "Owner – Vision Solutions",
  phone: "0750965006", displayPhone: "075 096 5006", email: "hlatshwayoandile705@gmail.com",
  whatsappNumber: "27750965006", displayWhatsapp: "+27 75 096 5006",
  whatsapp: "https://wa.me/27750965006?text=Hi%20Vision%20Solutions%2C%20I%27d%20like%20to%20enquire%20about%20your%20CCTV%2C%20camera%20and%20networking%20services.",
};
export const waLink = (text: string) => `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
export function formatPrice(cents: number) {
  const rands = Math.floor(cents / 100), rest = cents % 100;
  return `R${String(rands).replace(/\B(?=(\d{3})+(?!\d))/g, " ")}${rest ? "." + String(rest).padStart(2, "0") : ""}`;
}

export const nav = [
  { href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/cctv-services", label: "CCTV Services" },
  { href: "/shop", label: "Camera Shop" }, { href: "/networking", label: "Internet & Networking" }, { href: "/contact", label: "Contact" },
] as const;

export type ServiceItem = { id: string; name: string; group: "cctv" | "networking"; audience?: "Home" | "Business"; label: string; image: string; alt: string; short: string; features: readonly string[] };

export const cctvServices: ServiceItem[] = [
  { id: "cctv-installation", name: "CCTV Camera Installation", group: "cctv", label: "EXPERT SETUP", image: "/images/installation.webp", alt: "Technician installing a CCTV camera on an exterior wall", short: "Neat, professional mounting, cabling and configuration, planned around exactly what you need to see.", features: ["On-site assessment and camera placement", "Tidy cabling and secure mounting", "Testing and a full customer walkthrough"] },
  { id: "analog-systems", name: "Analog CCTV Systems", group: "cctv", label: "ANALOG SURVEILLANCE", image: "/images/analog.webp", alt: "White analog dome security camera", short: "Affordable, dependable monitoring with proven analog cameras and DVR recording.", features: ["Cost-effective multi-camera systems", "Day and night viewing options", "Works with compatible existing cabling"] },
  { id: "ip-systems", name: "IP Camera Systems", group: "cctv", label: "DIGITAL SURVEILLANCE", image: "/images/ip.webp", alt: "White IP security camera against a blue sky", short: "High-definition IP cameras with secure remote viewing from your phone or computer.", features: ["Sharp, high-resolution footage", "Secure remote viewing setup", "Scalable PoE and NVR systems"] },
  { id: "residential-cctv", name: "Residential CCTV", group: "cctv", label: "HOME PROTECTION", image: "/images/residential.webp", alt: "Secure modern family home with a landscaped garden", short: "Discreet camera coverage for entrances, driveways and gardens, protecting your family around the clock.", features: ["Coverage planned around your home", "Discreet cameras, clean installation", "Simple viewing on your phone"] },
  { id: "commercial-cctv", name: "Commercial CCTV", group: "cctv", label: "BUSINESS PROTECTION", image: "/images/commercial.webp", alt: "Modern commercial office building with a secure entrance", short: "Multi-camera recording systems for offices, shops, warehouses and commercial properties.", features: ["Entrances, stockrooms and perimeters", "Multi-camera recording systems", "Staff handover and ongoing support"] },
  { id: "cctv-maintenance", name: "CCTV Maintenance & Repairs", group: "cctv", label: "SYSTEM AFTERCARE", image: "/images/maintenance.webp", alt: "Technician servicing a security camera with precision tools", short: "Servicing, fault finding and repairs that keep every camera recording reliably.", features: ["Camera cleaning and health checks", "Recording and connection diagnostics", "Repairs, replacements and upgrades"] },
];
export const networkingServices: ServiceItem[] = [
  { id: "home-internet", name: "Home Internet Installation", group: "networking", audience: "Home", label: "GET CONNECTED", image: "/images/net-home-internet.webp", alt: "Technician connecting cables on home computer equipment", short: "We help you choose, install and activate the right internet connection for your household.", features: ["Connection setup and testing", "Router positioned for the best signal", "Guidance on suitable packages"] },
  { id: "home-wifi", name: "Home Wi-Fi Setup", group: "networking", audience: "Home", label: "WI-FI", image: "/images/net-home-wifi.webp", alt: "Wi-Fi router beside a television in a home", short: "Fast, secure Wi-Fi configured for every room, device and family member.", features: ["Secure network name and password", "Phones, TVs and laptops connected", "Speed and signal checks"] },
  { id: "home-network", name: "Home Network Installation", group: "networking", audience: "Home", label: "HOME NETWORKS", image: "/images/net-home-network.webp", alt: "Yellow Ethernet cable on a blue background", short: "Wired and wireless home networks for remote work, streaming, gaming and smart devices.", features: ["Neat Ethernet points where you need them", "Network planning for the whole home", "Support for smart devices and cameras"] },
  { id: "router-config", name: "Router Installation & Configuration", group: "networking", audience: "Home", label: "ROUTERS", image: "/images/net-router.webp", alt: "White Wi-Fi router with three antennas", short: "Routers installed, secured and tuned for dependable, everyday performance.", features: ["Installation and best-position placement", "Security, Wi-Fi and parental settings", "Firmware and performance checks"] },
  { id: "wifi-coverage", name: "Wi-Fi Coverage Solutions", group: "networking", audience: "Home", label: "FULL COVERAGE", image: "/images/net-wifi-coverage.webp", alt: "Wi-Fi symbol sculpture against a blue sky", short: "Eliminate dead spots with extenders, access points and mesh systems.", features: ["Signal survey of your property", "Access point and mesh installation", "Strong coverage indoors and out"] },
  { id: "business-internet", name: "Business Internet Installation", group: "networking", audience: "Business", label: "BUSINESS CONNECTIVITY", image: "/images/net-business-internet.webp", alt: "Office team working at connected computers", short: "Dependable connectivity for offices, shops and commercial sites.", features: ["Connection planning and installation", "Router and firewall setup", "Minimal disruption to your business"] },
  { id: "business-network", name: "Business Network Setup", group: "networking", audience: "Business", label: "SECURE NETWORKS", image: "/images/net-business-network.webp", alt: "IT professional working in a server room", short: "Secure, well-structured networks for your staff, devices and business systems.", features: ["Separate staff and guest networks", "Printers, POS and CCTV integration", "Secure access and data protection basics"] },
  { id: "office-infrastructure", name: "Office Network Infrastructure", group: "networking", audience: "Business", label: "INFRASTRUCTURE", image: "/images/net-office-infra.webp", alt: "Network rack with blue lighting", short: "Racks, switches and access points designed to grow with your office.", features: ["Rack, switch and patch panel installation", "Scalable, future-ready design", "Clean labelling and documentation"] },
  { id: "network-cabling", name: "Network Cabling", group: "networking", audience: "Business", label: "STRUCTURED CABLING", image: "/images/net-cabling.webp", alt: "Network cables connected to a patch panel", short: "Neat structured cabling installed, terminated and tested to a professional standard.", features: ["Cat5e / Cat6 cabling and wall points", "Termination and testing", "Tidy cable management"] },
  { id: "network-troubleshooting", name: "Network Troubleshooting & Maintenance", group: "networking", audience: "Business", label: "FAULT FINDING", image: "/images/net-troubleshooting.webp", alt: "IT technician organising network cables", short: "Fast fault finding and regular health checks to keep you connected.", features: ["Slow, dropping or unstable connections", "Performance and security checks", "Preventive maintenance"] },
];
export const services: ServiceItem[] = [...cctvServices, ...networkingServices];

const otherServices = ["Camera or product purchase", "General enquiry / free quote"];
export const serviceGroups = [
  { label: "CCTV services", items: cctvServices.map(s => s.name) },
  { label: "Internet & networking", items: networkingServices.map(s => s.name) },
  { label: "Other", items: otherServices },
];
export const serviceNames: readonly string[] = serviceGroups.flatMap(g => g.items);
export const legacyServiceNames: readonly string[] = ["Analog CCTV Cameras", "IP Cameras", "Professional Installation", "Maintenance & Repairs", "Residential Security", "Commercial Security", "Expert Support", "General enquiry"];

export const customerTypes = ["Home", "Individual", "Business"] as const;
export const propertyTypes = ["Residential", "Commercial"] as const;
export const statuses = ["New", "In review", "Scheduled", "Completed"] as const;

export const customerCategories = [
  { id: "Home", name: "Home Security Solutions", label: "FOR HOMEOWNERS & FAMILIES", image: "/images/cust-home.webp", alt: "A family home lit up at dusk", short: "Protect your family, driveway and garden with discreet cameras, reliable recording and a fast, stable home network.", points: ["Entrance, driveway and garden coverage", "Live viewing on your phone", "Home Wi-Fi and network setup"], service: "Residential CCTV", property: "Residential" },
  { id: "Individual", name: "Individual Security Solutions", label: "FOR INDIVIDUALS", image: "/images/cust-individual.webp", alt: "A man checking his smartphone outdoors", short: "Flexible, affordable setups for flats, rentals, home offices and personal needs, from a single camera to a complete kit.", points: ["Single cameras and starter kits", "Self-install or full installation", "Honest advice that fits your budget"], service: "Camera or product purchase", property: "Residential" },
  { id: "Business", name: "Business Security Solutions", label: "FOR BUSINESSES", image: "/images/cust-business.webp", alt: "A modern glass office building", short: "Scalable CCTV and network infrastructure for offices, shops, warehouses and commercial properties.", points: ["Multi-camera recording systems", "Business internet and office networks", "Ongoing maintenance and support"], service: "Commercial CCTV", property: "Commercial" },
] as const;

export const productCategories = [
  { slug: "analog-cctv", name: "Analog CCTV Cameras", short: "Dependable, budget-friendly cameras", image: "/images/shop-analog.webp" },
  { slug: "ip-cameras", name: "IP Security Cameras", short: "High-definition network cameras", image: "/images/shop-ip.webp" },
  { slug: "wireless-cameras", name: "Wireless Cameras", short: "Flexible Wi-Fi camera options", image: "/images/shop-wireless.webp" },
  { slug: "indoor-cameras", name: "Indoor Cameras", short: "Discreet cameras for inside spaces", image: "/images/shop-indoor.webp" },
  { slug: "outdoor-cameras", name: "Outdoor Cameras", short: "Weatherproof, night-ready protection", image: "/images/shop-outdoor.webp" },
  { slug: "dvr-nvr", name: "DVR and NVR Recorders", short: "Recording and storage for your system", image: "/images/shop-dvr.webp" },
  { slug: "accessories", name: "CCTV Accessories", short: "Brackets, boxes, drives and more", image: "/images/shop-accessories.webp" },
  { slug: "cables-power", name: "Cables, Connectors and Power Supplies", short: "Everything to connect and power it", image: "/images/shop-cables.webp" },
  { slug: "networking-equipment", name: "Networking Equipment", short: "Routers, switches and access points", image: "/images/shop-network.webp" },
] as const;
export const categoryBySlug = (slug: string) => productCategories.find(c => c.slug === slug);
