const items = ["CCTV Installation", "IP & Analog Cameras", "DVR / NVR Recorders", "Security Camera Sales", "Home & Business Internet", "Wi-Fi Solutions", "Network Cabling", "Maintenance & Repairs"];
export default function Marquee() {
  const group = (hidden: boolean) => <ul className="vs-marquee-group" aria-hidden={hidden || undefined}>{items.map(t => <li key={t}><i/>{t}</li>)}</ul>;
  return <div className="vs-marquee" role="presentation"><div className="vs-marquee-track">{group(false)}{group(true)}</div></div>;
}
