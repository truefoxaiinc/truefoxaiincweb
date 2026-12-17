import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { serviceGuides } from "@/data/service-guides";

export default function ServiceGuide({ slug }: { slug: string }) {
  const guide = serviceGuides[slug];
  if (!guide) return null;
  return (
    <section className="service-guide" id="service-guide" data-service-guide={slug} aria-labelledby="service-guide-title">
      <div className="shell service-guide-shell">
        <nav className="service-guide-nav" aria-label="Explore this service">
          <a href="#service-guide">Overview</a><a href="#service-benefits">Business value</a><a href="#service-use-cases">Use cases</a><a href="#service-workflow">How it works</a><a href="#service-project">Project planning</a><a href="#service-technical-details">Technical details</a>
        </nav>
        <div className="service-guide-intro">
          <div><span className="eyebrow">Service explained / Business perspective</span><h2 id="service-guide-title">{guide.title}</h2><p>{guide.plain}</p></div>
          <aside><span className="eyebrow">When this service is useful</span><p>{guide.fit}</p><Link href="/request-quote" className="service-guide-link">Discuss your requirements <ArrowUpRight /></Link></aside>
        </div>
        <section id="service-benefits" aria-labelledby="service-benefits-title" className="service-guide-block">
          <div className="service-guide-heading"><span className="eyebrow">01 / Business value</span><h3 id="service-benefits-title">What can improve?</h3><p>Potential benefits to measure against your current workflow, not promised results.</p></div>
          <div className="service-guide-benefits">{guide.benefits.map(([title,measure],index)=><article key={title}><span className="service-guide-number">0{index+1}</span><h4>{title}</h4><p>{measure}</p></article>)}</div>
        </section>
        <section id="service-use-cases" aria-labelledby="service-use-cases-title" className="service-guide-block">
          <div className="service-guide-heading"><span className="eyebrow">02 / Practical applications</span><h3 id="service-use-cases-title">How businesses could use this service.</h3><p>Illustrative scenarios for project discovery; these are not verified client deployments.</p></div>
          <div className="service-guide-cases">{guide.cases.map((item,index)=><article data-service-example={index+1} key={item.title}><span className="service-guide-number">Example 0{index+1}</span><h4>{item.title}</h4><dl><div><dt>Business problem</dt><dd>{item.problem}</dd></div><div><dt>How the solution works</dt><dd>{item.approach}</dd></div><div><dt>Expected output</dt><dd>{item.output}</dd></div><div><dt>What to measure</dt><dd>{item.measure}</dd></div></dl></article>)}</div>
        </section>
        <section id="service-workflow" aria-labelledby="service-workflow-title" className="service-guide-block">
          <div className="service-guide-heading"><span className="eyebrow">03 / Solution flow</span><h3 id="service-workflow-title">From input to operational value.</h3><p>Conceptual workflow; architecture is selected for your environment.</p></div>
          <ol className="service-guide-flow">{guide.flow.map(([title,text],index)=><li key={title}><span className="service-guide-number">0{index+1}</span><h4>{title}</h4><p>{text}</p></li>)}</ol>
        </section>
        <section id="service-project" aria-labelledby="service-project-title" className="service-guide-block">
          <div className="service-guide-heading"><span className="eyebrow">04 / Project planning</span><h3 id="service-project-title">What a scoped engagement involves.</h3><p>Agree the inputs, outputs and acceptance criteria before committing to a build.</p></div>
          <div className="service-guide-planning"><article><h4>What we need from you</h4><ul>{guide.inputs.map(item=><li key={item}>{item}</li>)}</ul></article><article><h4>Potential project deliverables</h4><ul>{guide.deliverables.map(item=><li key={item}>{item}</li>)}</ul></article><article><h4>Limitations and safeguards</h4><p>{guide.limits}</p></article><article><h4>What affects cost and delivery?</h4><p>{guide.scope}</p></article></div>
          <div className="service-guide-actions"><Link href="/request-quote" className="button button-primary">Request a scoped assessment <ArrowUpRight /></Link><a href="#service-technical-details" className="button button-ghost">Read the technical guide <ArrowUpRight /></a></div>
        </section>
      </div>
    </section>
  );
}
