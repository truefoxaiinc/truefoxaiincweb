import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";

const conversionRows = [["Monday",80,12],["Saturday",200,16]] as const;
const promotionRows = [["Before promotion",180,12],["During promotion",210,25],["After promotion",190,14]] as const;
const journey = [["Entered",1000],["Viewed main display",720],["Entered premium area",310],["Approached staff",180],["Completed purchase",65]] as const;
const percent = (n: number, d: number) => (100*n/d).toFixed(1)+"%";
function ConversionTable({ title, rows }: { title: string; rows: readonly (readonly [string,number,number])[] }) {
  return <div className="industry-example"><h3>{title}</h3><div className="industry-table-wrap" tabIndex={0} role="region" aria-label={title}><table><caption>Illustrative brochure figures — not measured client results</caption><thead><tr><th scope="col">Period</th><th scope="col">Visitors</th><th scope="col">Purchases</th><th scope="col">Conversion</th></tr></thead><tbody>{rows.map(([label,visits,purchases])=><tr key={label}><th scope="row">{label}</th><td>{visits}</td><td>{purchases}</td><td>{percent(purchases,visits)}</td></tr>)}</tbody></table></div></div>;
}
export default function IndustryInsights({ slug }: { slug: string }) {
  const retail = slug === "jewellery-retail-intelligence";
  if (!retail && slug !== "restaurant-intelligence") return null;
  return <section id="industry-insights" className="industry-insights" aria-labelledby="industry-insights-title"><div className="shell">
    <span className="eyebrow">Practical measurement / Solution architecture</span>
    <h2 id="industry-insights-title">{retail ? "Turn visitor counts into business questions." : "Connect restaurant activity to operational decisions."}</h2>
    <p>{retail ? "The following examples use illustrative numbers from the supplied retail brochures. Compare like-for-like visits and completed purchasing visits; do not treat these figures as client performance." : "These proposed measurement workflows require representative camera views, agreed definitions and technical validation. They are not live telemetry or confirmed features."}</p>
    {retail ? <>
      <div className="industry-examples-grid"><ConversionTable title="Traffic and conversion" rows={conversionRows}/><ConversionTable title="Promotion comparison" rows={promotionRows}/></div>
      <p>Saturday has more visits and purchases in this example, but lower conversion. Investigate staffing, merchandising and other influences rather than assuming a causal relationship.</p>
      <div className="industry-example"><h3>Illustrative customer journey</h3><ol className="industry-funnel">{journey.map(([label,n])=><li key={label}><div><span>{label}</span><strong>{n.toLocaleString("en-CA")}</strong></div><div className="industry-bar" aria-hidden="true"><i style={{width:(n/10)+"%"}}/></div></li>)}</ol><p>65 out of 1,000 visitors purchase in this illustrative journey (6.5%). Cross-zone counts and purchase attribution require validation.</p></div>
    </> : <div className="industry-example"><h3>Restaurant pilot measurement plan</h3><div className="industry-table-wrap" tabIndex={0} role="region" aria-label="Restaurant pilot metrics"><table><caption>Proposed measures — validate before deployment</caption><thead><tr><th scope="col">Measure</th><th scope="col">Validation</th></tr></thead><tbody>{[["Footfall","Compare entry counts against representative manual observations."],["Queue and wait estimates","Compare against sampled queue lengths and wait times."],["Table or zone occupancy","Compare estimates with observed utilisation."],["Cooking / selected objects","Evaluate agreed visible classes and failure cases."],["Orders and sales","Reconcile POS data by location and time window."]].map(([label,detail])=><tr key={label}><th scope="row">{label}</th><td>{detail}</td></tr>)}</tbody></table></div></div>}
    <div className="industry-examples-grid"><article className="industry-example"><h3>Security workflow</h3><ol><li>Approved camera feed</li><li>Configured event detection</li><li>Alert with available evidence</li><li>Human verification and response</li></ol></article><article className="industry-example"><h3>{retail?"Retail analytics workflow":"Restaurant analytics workflow"}</h3><ol><li>Suitable camera views and zones</li><li>Validated aggregate movement or activity measures</li><li>Optional POS and sales integration</li><li>Dashboard and reviewed recommendations</li></ol></article></div>
    <p>Truefox AI Inc. supports scoped development through its <Link href="/kochi">Kochi, India Branch</Link> and <Link href="/kitchener">Kitchener, Canada Home Office</Link>.</p>
    <nav className="industry-links" aria-label="Related industry engineering"><Link href="/ai-smart-security">AI CCTV and video analytics <ArrowUpRight /></Link><Link href="/iot-edge-ai">IoT and edge AI <ArrowUpRight /></Link><Link href="/services">All services <ArrowUpRight /></Link><Link href={retail?"/restaurant-intelligence":"/jewellery-retail-intelligence"}>{retail?"Restaurant intelligence":"Jewellery and retail intelligence"} <ArrowUpRight /></Link><Link className="button button-primary" href="/request-quote">Request a scoped assessment <ArrowUpRight /></Link></nav>
  </div></section>;
}
