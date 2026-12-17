import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";

export default function IndustrySolutions() {
  return <section className="industry-solutions" aria-labelledby="industry-solutions-title">
    <div className="shell"><span className="eyebrow">Industry solutions / Applied computer vision</span>
      <h2 id="industry-solutions-title">AI security and operational intelligence by industry.</h2>
      <p>Explore sector-specific camera analytics, business use cases, integration and pilot requirements. Each solution is scoped and validated for the operating environment.</p>
      <div className="industry-solutions-grid">
        <article><span className="eyebrow">01 / High-value retail</span><h3>Jewellery security & retail analytics</h3><p>Configured incident alerts, customer traffic, store journey, POS-linked conversion and multi-branch reporting.</p><Link href="/jewellery-retail-intelligence">Explore jewellery and retail intelligence <ArrowUpRight /></Link></article>
        <article><span className="eyebrow">02 / Hospitality</span><h3>Restaurant & kitchen intelligence</h3><p>Configured security events, kitchen activity, guest traffic, proposed queue and occupancy estimates, and POS-linked planning.</p><Link href="/restaurant-intelligence">Explore restaurant intelligence <ArrowUpRight /></Link></article>
      </div>
    </div>
  </section>;
}
