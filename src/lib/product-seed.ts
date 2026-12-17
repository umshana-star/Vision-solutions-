// Starter catalogue shown until the owner edits it in the dashboard. Prices are intentionally left blank
// ("Price on request") so no unconfirmed prices are published. Add real prices in the dashboard.
type Seed = { name: string; category: string; description: string; imageUrl?: string; featured?: boolean };
const ask = " Contact us for current models, specifications and pricing.";
export const seedProducts: Seed[] = [
  { name: "2MP Analog Dome Camera", category: "analog-cctv", featured: true, description: "A discreet, dependable dome camera for homes, shops and offices." + ask },
  { name: "2MP Analog Bullet Camera", category: "analog-cctv", imageUrl: "/images/shop-outdoor.webp", description: "A sturdy bullet camera with a clear, wide view for entrances and perimeters." + ask },
  { name: "4MP IP Bullet Camera (PoE)", category: "ip-cameras", featured: true, description: "Sharp high-definition video with remote viewing, powered and connected over a single network cable." + ask },
  { name: "5MP IP Dome Camera (PoE)", category: "ip-cameras", imageUrl: "/images/shop-indoor.webp", description: "A vandal-resistant style dome with crisp detail for indoor and covered areas." + ask },
  { name: "Outdoor Wi-Fi Camera with Night Vision", category: "wireless-cameras", featured: true, description: "A flexible wireless camera that is easy to position, with night viewing and phone access." + ask },
  { name: "Battery-Powered Wireless Camera", category: "wireless-cameras", description: "Wire-free installation for places where cabling is difficult." + ask },
  { name: "Indoor Pan & Tilt Wi-Fi Camera", category: "indoor-cameras", description: "Keep an eye on living areas, offices and stockrooms with a camera you can steer from your phone." + ask },
  { name: "Compact Indoor Dome Camera", category: "indoor-cameras", imageUrl: "/images/analog.webp", description: "A small, unobtrusive camera that blends into any ceiling." + ask },
  { name: "Weatherproof Outdoor Bullet Camera", category: "outdoor-cameras", featured: true, description: "Built for sun, dust and rain, with night vision for round-the-clock coverage." + ask },
  { name: "Outdoor Colour Night Vision Camera", category: "outdoor-cameras", imageUrl: "/images/ip.webp", description: "Clear, detailed footage for driveways, gates and yards after dark." + ask },
  { name: "4-Channel DVR Recorder", category: "dvr-nvr", description: "Record and review up to four analog cameras with easy playback and remote viewing." + ask },
  { name: "8-Channel PoE NVR Recorder", category: "dvr-nvr", imageUrl: "/images/shop-network.webp", description: "A network video recorder for IP camera systems, with PoE ports to simplify installation." + ask },
  { name: "Camera Mounting Brackets", category: "accessories", description: "Wall, ceiling and corner brackets for secure, correctly angled camera positioning." + ask },
  { name: "Weatherproof Junction Boxes", category: "accessories", description: "Protect outdoor connections from the weather for a clean, durable installation." + ask },
  { name: "Surveillance Hard Drives", category: "accessories", imageUrl: "/images/shop-dvr.webp", description: "Storage built for continuous recording in your DVR or NVR." + ask },
  { name: "Coaxial and Power Cable", category: "cables-power", description: "Combined video and power cable for analog CCTV runs." + ask },
  { name: "BNC and DC Connector Packs", category: "cables-power", description: "Reliable connectors to terminate and join camera cables." + ask },
  { name: "12V Power Supplies", category: "cables-power", description: "Stable power for your cameras and recorders." + ask },
  { name: "Dual-Band Wi-Fi Router", category: "networking-equipment", featured: true, imageUrl: "/images/net-router.webp", description: "Fast, reliable home and small-office Wi-Fi with secure configuration." + ask },
  { name: "PoE Network Switch", category: "networking-equipment", description: "Power and connect IP cameras and network devices through a single managed point." + ask },
  { name: "Wi-Fi Access Point and Extender", category: "networking-equipment", imageUrl: "/images/net-wifi-coverage.webp", description: "Extend strong Wi-Fi coverage to every corner of your home or business." + ask },
];
