import HomeScrollMotion from "./HomeScrollMotion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@/components/Icons";
import EditorialBlogCard from "@/components/EditorialBlogCard";
import type { BlogPost } from "@/lib/cms";
import { blogSummary } from "@/lib/blog-discovery";
import { solutions, site } from "@/data/site";
import { attentionMinderImagePath } from "@/data/attention-minder";
import IndustrySolutions from "@/components/IndustrySolutions";
import HomeTechnicalArt, { HeroArtwork, type HomeArtKind } from "@/components/HomeTechnicalArt";

const industries = [
  ["01", "SECURITY & CRITICAL OPERATIONS", "Situational awareness, identity intelligence and governed response for environments where every decision matters."],
  ["02", "MANUFACTURING & INDUSTRIAL SYSTEMS", "Visual inspection, anomaly detection and predictive insight for safer, more resilient operations."],
  ["03", "HEALTHCARE & DIGITAL HEALTH", "Assistive intelligence and secure digital experiences designed around patients, professionals and care workflows."],
  ["04", "RETAIL & CUSTOMER EXPERIENCE", "Visual insight, personalised service and intelligent workflows that make every interaction more responsive."],
  ["05", "ENTERPRISE KNOWLEDGE", "Secure search, grounded answers and supervised agents that put organisational knowledge to work."],
  ["06", "RESEARCH & NEW VENTURES", "Feasibility, rapid prototyping and product engineering for ambitious ideas without an existing playbook."]
];
const process = [
  ["DISCOVER", "FIND THE RIGHT PROBLEM", "We align on the outcome, the people it serves, the decisions it must improve and the reality in which it needs to work."],
  ["PROVE", "TEST WHAT MUST BE TRUE", "We use representative data and focused prototypes to resolve critical unknowns and define clear evidence of success."],
  ["ENGINEER", "BUILD THE COMPLETE SYSTEM", "We bring product, AI, data, cloud, edge and experience engineering together into one dependable system."],
  ["DEPLOY", "PUT IT TO WORK—WITH CONTROL", "We launch with observability, secure access, human oversight and the operational support needed to run with confidence."],
  ["IMPROVE", "LEARN FROM REALITY", "We monitor performance, exceptions and adoption—then adapt the system as users, data and operating conditions evolve."]
];
const faqs = [
  ["WHAT DOES TRUEFOX AI BUILD?", "We design and engineer AI-powered products for real operational needs—from computer vision, machine learning and intelligent agents to connected devices, enterprise platforms and custom web and mobile applications."],
  ["WHERE CAN YOUR SYSTEMS RUN?", "Wherever the work requires them. We design for cloud, private cloud, on-premise, edge or hybrid environments—balancing response time, privacy, connectivity, resilience and existing infrastructure."],
  ["HOW DOES AN ENGAGEMENT BEGIN?", "We begin by understanding the problem: who it affects, what decisions need to improve, which data and systems are involved and how success will be measured. From there, we recommend the right starting point—discovery, prototype, pilot or production engineering."],
  ["DOES TRUEFOX AI WORK WITH INTERNATIONAL CLIENTS?", "Yes. Truefox AI supports clients internationally through an integrated team operating across Canada and India, with a delivery model designed for close collaboration from discovery through long-term improvement."]
];

const systems = [
["VISION INTELLIGENCE", "SEE WHAT’S HAPPENING. KNOW WHAT TO DO NEXT.", "We turn live video, images and sensor data into meaningful events, actionable alerts and traceable evidence—while keeping people in control of every critical decision.", ["DETECT", "TRACK", "INSPECT", "RESPOND"]],
              ["KNOWLEDGE INTELLIGENCE", "TURN WHAT YOUR ORGANISATION KNOWS INTO WHAT YOUR PEOPLE CAN USE.", "We connect approved enterprise knowledge to secure AI assistants—delivering grounded answers, visible sources and role-aware access wherever work happens.", ["RETRIEVE", "VERIFY", "CONTROL", "EVALUATE"]],
              ["AGENT INTELLIGENCE", "MOVE WORK FORWARD. KEEP PEOPLE IN CONTROL.", "Our AI agents coordinate tools, information and multi-step workflows—while permissions, approvals, execution history and exceptions remain visible at every stage.", ["CONNECT", "APPROVE", "AUDIT", "HAND OFF"]],
              ["EDGE INTELLIGENCE", "THINK CLOSER TO THE SIGNAL. ACT WITHOUT THE DELAY.", "We bring intelligence to devices, sensors and gateways—enabling faster decisions, resilient operations and privacy-conscious processing wherever the work happens.", ["SENSE", "INFER", "CONNECT", "MANAGE"]]
] as const;

const systemLinks = ["/ai-smart-security", "/private-ai-assistants", "/agentic-automation", "/iot-edge-ai"] as const;
const capabilityOrder = [
  { index: 0, art: "vision", feature: true, label: "Perceive" },
  { index: 2, art: "knowledge", feature: true, label: "Understand" },
  { index: 3, art: "agents", label: "Orchestrate" },
  { index: 4, art: "edge", label: "Connect" },
  { index: 1, art: "identity", label: "Verify" },
  { index: 5, art: "models", label: "Model" },
  { index: 6, art: "product", label: "Build" },
  { index: 7, art: "research", label: "Validate" }
] as const satisfies readonly { index: number; art: HomeArtKind; feature?: boolean; label: string }[];
const systemArt = ["vision", "knowledge", "agents", "edge"] as const;

function SectionHeading({ id, label, title, text }: { id: string; label: string; title: string; text: string }) {
  return <div className="home-redesign-heading"><div><span className="eyebrow">{label}</span><h2 id={id}>{title}</h2></div><p>{text}</p></div>;
}

function ProjectActions({ secondary = "/services", secondaryLabel = "Explore services" }: { secondary?: string; secondaryLabel?: string }) {
  return <div className="home-redesign-actions">
    <Link href="/request-quote" className="button button-primary">Discuss your project <ArrowUpRight /></Link>
    <Link href={secondary} className="button button-ghost">{secondaryLabel} <ArrowUpRight /></Link>
  </div>;
}

export default function HomePage({ insights = [] }: { insights?: BlogPost[] }) {
  return (
    <main id="main-content" className="home-redesign home-premium">
      <section className="home-redesign-hero premium-hero" aria-labelledby="home-hero-title">
        <div className="premium-hero-backdrop"><Image src="/media/video-poster-4k.webp" alt="" fill sizes="100vw" priority /></div>
        <div className="shell home-redesign-shell premium-hero-inner">
          <div className="premium-hero-top"><span>Applied intelligence / 01</span><span>Canada · India · International</span></div>
          <div className="home-redesign-hero-grid premium-hero-grid">
            <div className="home-redesign-hero-copy">
              <span className="eyebrow">AI engineering · Intelligent systems · Real-world impact</span>
              <h1 id="home-hero-title">Intelligence<br />engineered <em>for reality.</em></h1>
              <p className="home-redesign-lede">Technology that moves business forward. We bring artificial intelligence, software and connected systems together to solve practical business and industry challenges—from computer vision and private AI to governed automation, IoT and digital products.</p>
              <ProjectActions />
              <div className="home-redesign-hero-foot"><span>Home Office · <Link href="/kitchener">Kitchener, Canada</Link></span><span>Branch · <Link href="/kochi">Kochi, India</Link></span></div>
            </div>
            <div className="premium-hero-visual">
              <span className="premium-visual-label">Conceptual illustration / intelligent systems</span>
              <HeroArtwork />
              <div className="premium-visual-footer"><span>PERCEIVE</span><span>UNDERSTAND</span><span>TRANSFORM</span></div>
            </div>
          </div>
          <div className="premium-hero-bottom">
            <a className="premium-scroll-link" href="#home-capabilities"><span aria-hidden="true">↓</span> Discover our capabilities</a>
            <details className="home-redesign-film premium-film">
              <summary>Watch our brand film <span aria-hidden="true">▶</span></summary>
              <video controls muted playsInline preload="none" poster="/media/video-poster-4k.webp" aria-label="Truefox AI brand film">
                <source src="/media/truefox-ai-1080.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </details>
          </div>
          <div className="home-redesign-proof-strip" aria-label="Truefox engineering approach">
            <div><strong>{solutions.length}</strong><span>Connected capabilities</span></div><div><strong>{site.offices.length}</strong><span>Operating regions</span></div><div><strong>05</strong><span>Delivery stages</span></div><div><strong>01</strong><span>Integrated delivery team</span></div>
          </div>
        </div>
      </section>

      <section id="home-capabilities" className="home-redesign-section" aria-labelledby="home-capabilities-title">
        <div className="shell home-redesign-shell">
          <SectionHeading id="home-capabilities-title" label="01 / Capabilities" title="One team. Connected intelligence." text="Engage us for one focused capability or combine them into a complete platform designed around your operation." />
          <div className="premium-capability-bento">
            {capabilityOrder.map(entry=>{
              const item=solutions[entry.index];
              const feature="feature" in entry && entry.feature;
              return <article key={item.title} className={"premium-capability" + (feature ? " premium-capability-feature" : "")}>
                <Link href={item.href || "/services"} className="premium-capability-link">
                  <div className="premium-capability-top"><span>{item.eyebrow} / {entry.label}</span><ArrowUpRight /></div>
                  <div className="premium-capability-visual"><HomeTechnicalArt kind={entry.art} /></div>
                  <div className="premium-capability-copy"><h3>{item.title}</h3><p>{item.text}</p><span className="home-redesign-inline-link">Explore capability <ArrowUpRight /></span></div>
                </Link>
              </article>;
            })}
          </div>
          <div className="home-redesign-section-actions"><Link href="/services" className="button button-ghost">View all services <ArrowUpRight /></Link><Link href="/about" className="home-redesign-inline-link">About Truefox AI <ArrowUpRight /></Link></div>
        </div>
      </section>

      <section className="home-redesign-section home-redesign-section-deep" aria-labelledby="home-systems-title">
        <div className="shell home-redesign-shell">
          <SectionHeading id="home-systems-title" label="02 / Applied systems" title="Built beyond the demo." text="We shape systems around users, infrastructure, data and operating conditions—balancing speed, governance and accuracy." />
          <div className="premium-systems">
            {systems.map(([label,title,text,tags],index)=><article className="premium-system" key={label}>
              <div className="premium-system-visual"><span className="premium-visual-label">System concept / 0{index+1}</span><HomeTechnicalArt kind={systemArt[index]} /><div className="premium-system-visual-footer">{tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
              <div className="premium-system-copy"><div className="home-redesign-system-top"><span>0{index+1}</span><span>{label}</span></div>
                <h3>{title}</h3><p>{text}</p><Link href={systemLinks[index]} className="home-redesign-inline-link">Explore {label.toLowerCase()} <ArrowUpRight /></Link>
              </div>
            </article>)}
          </div>
          <div className="home-redesign-section-actions"><Link href="/case-studies" className="button button-ghost">Explore selected work <ArrowUpRight /></Link><Link href="/clients-partners" className="home-redesign-inline-link">Clients & partners <ArrowUpRight /></Link></div>
        </div>
      </section>

      <IndustrySolutions />
      <HomeScrollMotion />

      <section className="home-redesign-section" aria-labelledby="home-industries-title">
        <div className="shell home-redesign-shell">
          <SectionHeading id="home-industries-title" label="03 / Industries" title="Intelligence in context." text="We reuse sound engineering foundations while designing for each domain’s workflows, risks, regulations and evidence requirements." />
          <div className="home-redesign-industry-grid">
            {industries.map(([number,title,text])=><article className="home-redesign-industry" key={title}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="home-redesign-section home-redesign-section-deep" aria-labelledby="home-delivery-title">
        <div className="shell home-redesign-shell">
          <SectionHeading id="home-delivery-title" label="04 / Delivery" title="From first question to production." text="Prove what matters before scaling. Build for security, governance, observability, maintainability and adoption." />
          <ol className="home-redesign-process">{process.map(([label,title,text],index)=><li key={label}><span className="home-redesign-step-number">0{index+1}</span><span className="home-redesign-step-label">{label}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
          <div className="home-redesign-section-actions"><Link href="/research-development" className="button button-ghost">Start with feasibility <ArrowUpRight /></Link><Link href="/why-choose-us" className="home-redesign-inline-link">Why Truefox AI <ArrowUpRight /></Link></div>
        </div>
      </section>

      <section className="home-redesign-section" aria-labelledby="home-product-title">
        <div className="shell home-redesign-shell">
          <div className="home-redesign-product">
            <div className="home-redesign-product-visual premium-product-visual"><div className="premium-product-orbits" aria-hidden="true"><i /><i /><i /></div><Image src={attentionMinderImagePath} alt="Attention Minder app icon" width={1024} height={1024} sizes="(max-width: 760px) 180px, 240px" /><span>TRUEFOX AI · DIGITAL WELLBEING</span></div>
            <div className="home-redesign-product-copy"><span className="eyebrow">05 / Product spotlight</span><h2 id="home-product-title">Attention Minder.</h2><p>Understand attention patterns, build healthier focus habits and follow progress through guided assessments, personalised training and practical activities.</p>
              <div className="home-redesign-actions"><Link href="/attention-minder" className="button button-primary">Explore Attention Minder <ArrowUpRight /></Link><Link href="/products" className="button button-ghost">All products <ArrowUpRight /></Link></div>
              <p className="home-redesign-note">For personal awareness and everyday wellbeing; not a medical diagnosis or a replacement for professional medical advice.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-redesign-section home-redesign-section-deep" aria-labelledby="home-global-title">
        <div className="shell home-redesign-shell">
          <SectionHeading id="home-global-title" label="06 / Global delivery" title="Close to the challenge. Connected through the build." text="Truefox AI brings strategy, research, design and engineering together across Canada and India to support international organisations." />
          <div className="home-redesign-office-grid">
            <article><span className="home-redesign-label">HOME OFFICE · CANADA</span><h3>Kitchener, Ontario</h3><p>Client strategy, collaboration and delivery leadership.</p><Link href="/kitchener" className="home-redesign-inline-link">Explore our Kitchener Home Office <ArrowUpRight /></Link></article>
            <article><span className="home-redesign-label">BRANCH · INDIA</span><h3>Kochi, Kerala</h3><p>AI research, product engineering and technical support.</p><Link href="/kochi" className="home-redesign-inline-link">Explore our Kochi Branch <ArrowUpRight /></Link></article>
          </div>
          <div className="home-redesign-section-actions"><Link href="/contact" className="button button-primary">Connect with our team <ArrowUpRight /></Link><Link href="/team" className="home-redesign-inline-link">Meet the team <ArrowUpRight /></Link></div>
        </div>
      </section>

      <section className="home-redesign-section" aria-labelledby="home-insights-title">
        <div className="shell home-redesign-shell">
          <SectionHeading id="home-insights-title" label="07 / Engineering insights" title="Practical thinking for real-world AI." text="Explore engineering perspectives on deployment, evaluation and the decisions behind dependable intelligent systems." />
          {insights.length>0 && <div className="editorial-card-grid home-redesign-insights">{insights.map(post=><EditorialBlogCard post={blogSummary(post)} key={post.id} />)}</div>}
          <div className="home-redesign-section-actions"><Link href="/blog" className="button button-ghost">Explore all articles <ArrowUpRight /></Link></div>
        </div>
      </section>

      <section className="home-redesign-section home-redesign-section-deep" aria-labelledby="home-faq-title">
        <div className="shell home-redesign-shell home-redesign-faq-grid">
          <div><span className="eyebrow">08 / Common questions</span><h2 id="home-faq-title">The questions worth answering early.</h2><p>What we build, how we work and how to move from an idea to a dependable system.</p><Link href="/faq" className="home-redesign-inline-link">View all FAQs <ArrowUpRight /></Link></div>
          <div className="home-redesign-faq-list">{faqs.map(([question,answer],index)=><details key={question} open={index===0}><summary><span>{question}</span><span className="home-redesign-faq-icon" aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="home-redesign-cta" aria-labelledby="home-cta-title">
        <div className="shell home-redesign-shell home-redesign-cta-inner"><div><span className="eyebrow">Your next system</span><h2 id="home-cta-title">From operational challenge to intelligent system.</h2><p>Bring us the workflow that slows you down, the decision that needs better information or the idea that deserves to become real. We’ll help determine what to build and how to move forward.</p></div><ProjectActions secondary="/book-demo" secondaryLabel="Book a demo" /></div>
      </section>
    </main>
  );
}
