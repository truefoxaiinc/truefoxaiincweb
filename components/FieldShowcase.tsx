"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, PlayIcon } from "./Icons";

const examples = [
  {
    name: "Computer vision", image: "inspection", path: "/custom-ai-ml",
    title: "AI built for", middle: "the way", accent: "you work.",
    copy: "We build vision systems that spot defects on production lines and private AI assistants that find answers in your company’s documents.",
  },
  {
    name: "Private AI", image: "knowledge", path: "/private-ai-assistants",
    title: "Your team’s", middle: "knowledge,", accent: "on demand.",
    copy: "Search approved manuals, policies and project files in one place. Give each answer a source your team can check.",
  },
  {
    name: "Edge AI", image: "edge", path: "/iot-edge-ai",
    title: "Decisions", middle: "made at", accent: "the edge.",
    copy: "Process camera and sensor data where it originates, even when a factory or remote site has an unreliable connection.",
  },
];

export default function FieldShowcase() {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];
  return <section className="field-showcase" aria-labelledby="home-hero-title">
    <div className="field-scene">
      <Image key={example.image} className="premium-hero-art field-photo" src={`/images/${example.image}.webp`}
        alt="" fill priority={selected === 0} loading={selected ? "eager" : undefined} sizes="100vw" />
      <div className="field-shade" />
      <div className="shell field-inner">
        <div className="field-copy" aria-live="polite" aria-atomic="true">
          <div className="field-kicker">Truefox AI <span /> Engineering</div>
          <h1 id="home-hero-title">{example.title} <br />{example.middle} <em>{example.accent}</em></h1>
          <p>{example.copy}</p>
        </div>
        <div className="field-actions">
          <Link href="/request-quote" className="button button-primary">Discuss your project <ArrowUpRight /></Link>
          <a href="#home-capabilities">Explore services <span aria-hidden="true">↓</span></a>
        </div>
        <Link className="field-caption" href={example.path}>
          <span aria-hidden="true" />{example.name}<ArrowUpRight />
        </Link>
      </div>
    </div>
    <div className="field-switcher" role="group" aria-label="Choose a featured application">
      <div className="shell">
        {examples.map((item, i) => (
          <button key={item.image} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>
            <span>0{i + 1}</span>{item.name}
          </button>
        ))}
      </div>
    </div>
    <div className="field-strip">
      <div className="shell">
        <nav aria-label="Our offices"><Link href="/kitchener">Kitchener, Canada</Link><Link href="/kochi">Kochi, India</Link></nav>
        <details onToggle={event => {
          if (!event.currentTarget.open) event.currentTarget.querySelector("video")?.pause();
        }}>
          <summary><PlayIcon width={24} height={24} /> Watch our brand film</summary>
          <video controls muted playsInline preload="none" poster="/media/video-poster-4k.webp" aria-label="Truefox AI brand film">
            <source src="/media/truefox-ai-1080.mp4" type="video/mp4" />
          </video>
        </details>
      </div>
    </div>
  </section>;
}
