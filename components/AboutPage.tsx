import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@/components/Icons";
import { PageEntityGraph } from "@/components/seo/JsonLd";
import { site, solutions, type PageData } from "@/data/site";

function AboutHeading({ id, label, title, text }: { id: string; label: string; title: string; text: string }) {
  return <div className="about-redesign-heading"><div><span className="eyebrow">{label}</span><h2 id={id}>{title}</h2></div><p>{text}</p></div>;
}

const companyLinks = [
  { href: "/team", label: "Meet our team", text: "The people and disciplines behind research, product engineering and client delivery." },
  { href: "/why-choose-us", label: "Why Truefox AI", text: "Explore our approach to dependable systems, collaboration and long-term ownership." },
  { href: "/case-studies", label: "Explore selected work", text: "Understand the operating context, engineering challenges and implementation approaches." },
  { href: "/careers", label: "Careers at Truefox AI", text: "Explore opportunities to build intelligent systems with our team." },
  { href: "/clients-partners", label: "Clients & partners", text: "Learn about collaboration and specialist engineering partnerships." },
  { href: "/blog", label: "Engineering insights", text: "Read practical perspectives on AI architecture, deployment and evaluation." }
] as const;

export default function AboutPage({ page }: { page: PageData }) {
  const principles = (page.cards ?? []).filter(card => !card.href);
  const canada = page.cards?.find(card => card.href === "/kitchener");
  const india = page.cards?.find(card => card.href === "/kochi");
  const guidance = page.sections?.find(section => section.eyebrow === "WHAT GUIDES US");
  const strategy = page.sections?.find(section => section.eyebrow === "BUSINESS STRATEGY");
  const partnership = page.sections?.find(section => section.eyebrow === "HOW WE PARTNER");
  return <main id="main-content" className="about-redesign">
    <PageEntityGraph slug={page.slug} title={page.title} description={page.description} eyebrow={page.navLabel} kind={page.kind} cards={page.cards} sections={page.sections} />
    <section className="about-redesign-hero" aria-labelledby="about-hero-title">
      <div className="shell about-redesign-shell">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b aria-current="page">{page.navLabel}</b></nav>
        <div className="about-redesign-hero-grid">
          <div className="about-redesign-hero-copy">
            <span className="eyebrow">Company / Truefox AI</span>
            <h1 id="about-hero-title">{page.title}</h1><p>{page.intro}</p>
            <div className="about-redesign-actions">
              <Link href={page.cta?.href || "/contact"} className="button button-primary">{page.cta?.label || "Start a conversation"} <ArrowUpRight /></Link>
              <Link href="/team" className="button button-ghost">Meet our team <ArrowUpRight /></Link>
            </div>
          </div>
          <div className="about-redesign-brand-panel">
            <div className="about-redesign-panel-top"><span>TRUEFOX AI / COMPANY</span><span>CANADA · INDIA</span></div>
            <div className="about-redesign-brand-image">
              <Image src="/media/video-poster-4k.webp" alt="Abstract Truefox AI brand network illustration" fill priority sizes="(max-width: 900px) 100vw, 46vw" />
              <div className="about-redesign-brand-overlay"><span>Strategy · Product · Engineering</span><strong>One team.<br />Connected by the work.</strong></div>
            </div>
            <div className="about-redesign-panel-bottom"><span>Home Office · Canada</span><span>Branch · India</span></div>
          </div>
        </div>
        <nav className="about-redesign-jump" aria-label="About page sections">
          <a href="#about-company">Company details</a><a href="#about-principles">Our principles</a><a href="#about-offices">Our offices</a><a href="#about-partnership">How we partner</a><a href="#about-explore">Explore Truefox AI</a>
        </nav>
      </div>
    </section>
    <section id="about-company" className="about-redesign-section" aria-labelledby="about-company-title">
      <div className="shell about-redesign-shell">
        <AboutHeading id="about-company-title" label="01 / Company profile" title="Truefox AI, at a glance." text="Truefox AI is an AI product and engineering company operating across Canada and India, supporting clients from early discovery through production and continuous improvement." />
        <div className="about-redesign-profile">
          <div className="about-redesign-identity">
            <span className="about-redesign-label">Company identity</span><h3>{site.name}</h3><p>{page.description}</p>
            <dl><div><dt>Legal entity</dt><dd>{site.name}</dd></div><div><dt>Delivery</dt><dd>Canada · India · International</dd></div><div><dt>Contact</dt><dd><a href={"mailto:" + site.email}>{site.email}</a></dd></div></dl>
            <Link href="/services" className="about-redesign-inline">Explore AI development services <ArrowUpRight /></Link>
          </div>
          <div className="about-redesign-stats" aria-label="Company operating model">
            {(page.stats ?? []).map(stat=><div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
        </div>
      </div>
    </section>
    <section id="about-principles" className="about-redesign-section about-redesign-deep" aria-labelledby="about-principles-title">
      <div className="shell about-redesign-shell">
        <AboutHeading id="about-principles-title" label="02 / Mission, vision & standards" title="Make intelligence useful." text="The purpose, working model and engineering standard behind the systems we build." />
        <div className="about-redesign-principle-grid">
          {principles.map((card,index)=><article key={card.title}><div className="about-redesign-card-top"><span>0{index+1}</span><span>{card.eyebrow}</span></div><h3>{card.title}</h3><p>{card.text}</p></article>)}
        </div>
        {guidance && <div className="about-redesign-guidance">
          <div><span className="eyebrow">{guidance.eyebrow}</span><h3>{guidance.title}</h3><p>{guidance.text}</p></div>
          <ol>{guidance.bullets?.map((bullet,index)=><li key={bullet}><span>0{index+1}</span>{bullet}</li>)}</ol>
        </div>}
      </div>
    </section>
    <section id="about-offices" className="about-redesign-section" aria-labelledby="about-offices-title">
      <div className="shell about-redesign-shell">
        <AboutHeading id="about-offices-title" label="03 / Global presence" title="Two regions. One connected team." text="Our teams connect client strategy, AI research, product engineering and technical delivery across Canada and India." />
        <div className="about-redesign-office-grid">
          <article><div className="about-redesign-office-head"><span className="about-redesign-label">Home Office · Canada</span><span aria-hidden="true">CA</span></div>
            <h3>Kitchener, Ontario</h3><p>{canada?.text}</p><address>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}<br />Canada<br /><a className="about-redesign-inline" href={site.phones.canada.href}>{site.phones.canada.label}</a></address>
            <Link className="about-redesign-inline" href="/kitchener">Explore our Kitchener Home Office <ArrowUpRight /></Link>
          </article>
          <article><div className="about-redesign-office-head"><span className="about-redesign-label">Branch · India</span><span aria-hidden="true">IN</span></div>
            <h3>Kochi, Kerala</h3><p>{india?.text}</p><address>Olangattu Tower<br />Chittethukara, Kakkanad<br />Kochi, Kerala 682037<br />India<br /><a className="about-redesign-inline" href={site.phones.india.href}>{site.phones.india.label}</a></address>
            <Link className="about-redesign-inline" href="/kochi">Meet our Kochi Branch team <ArrowUpRight /></Link>
          </article>
        </div>
      </div>
    </section>
    <section id="about-partnership" className="about-redesign-section about-redesign-deep" aria-labelledby="about-partnership-title">
      <div className="shell about-redesign-shell">
        {partnership && <>
          <AboutHeading id="about-partnership-title" label="04 / How we partner" title={partnership.title} text={partnership.text} />
          <ol className="about-redesign-partner-grid">{partnership.bullets?.map((bullet,index)=>{
            const [stage,...rest]=bullet.split(" · ");
            return <li key={bullet}><span>0{index+1}</span><h3>{stage}</h3><p>{rest.join(" · ")}</p></li>;
          })}</ol>
        </>}
        {strategy && <div className="about-redesign-guidance brochure-strategy"><div><span className="eyebrow">{strategy.eyebrow}</span><h3>{strategy.title}</h3><p>{strategy.text}</p></div><ol>{strategy.bullets?.map((bullet,index)=><li key={bullet}><span>0{index+1}</span>{bullet}</li>)}</ol></div>}
        <div className="about-redesign-capabilities">
          <div><span className="eyebrow">Connected engineering</span><h3>From specialist work to complete systems.</h3><p>Explore our existing capability areas and find the right starting point for your project.</p></div>
          <nav aria-label="Engineering capabilities">{solutions.map(solution=><Link href={solution.href || "/services"} key={solution.title}>{solution.title}<ArrowUpRight /></Link>)}</nav>
        </div>
        <Link href="/services" className="button button-ghost">View all services <ArrowUpRight /></Link>
      </div>
    </section>
    <section id="about-explore" className="about-redesign-section" aria-labelledby="about-explore-title">
      <div className="shell about-redesign-shell">
        <AboutHeading id="about-explore-title" label="05 / Explore Truefox AI" title="Get to know the people and the work." text="Learn more about our team, engineering approach, selected work, partnerships and technical perspectives." />
        <div className="about-redesign-explore-grid">{companyLinks.map(link=><article key={link.href}><Link href={link.href}><div><h3>{link.label}</h3><ArrowUpRight /></div><p>{link.text}</p></Link></article>)}</div>
      </div>
    </section>
    <section className="about-redesign-cta" aria-labelledby="about-cta-title">
      <div className="shell about-redesign-shell about-redesign-cta-inner">
        <div><span className="eyebrow">Ready when you are</span><h2 id="about-cta-title">Bring us the question. Leave with a way forward.</h2><p>Tell us what needs to work better, the environment it must work within and the outcome you’re aiming for. We’ll help identify the most practical next step.</p></div>
        <div className="about-redesign-actions"><Link href={page.cta?.href || "/contact"} className="button button-primary">{page.cta?.label || "Start a conversation"} <ArrowUpRight /></Link><Link href="/request-quote" className="button button-ghost">Discuss your project <ArrowUpRight /></Link></div>
      </div>
    </section>
  </main>;
}
