"use client";

import "./Navigation.css";
import { useCollapsible } from "@astryxdesign/core/Collapsible";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navGroups } from "@/data/site";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowUpRight, ChevronDown, CloseIcon, MenuIcon } from "@/components/Icons";

function MobileGroup({ group, pathname, onNavigate }: {
  group: (typeof navGroups)[number];
  pathname: string;
  onNavigate: () => void;
}) {
  const current = group.items.some(([, href]) => href === pathname);
  const { isOpen, triggerProps, regionProps } = useCollapsible({
    isCollapsible: { defaultIsOpen: current },
  });
  return (
    <div className="mobile-group">
      <button type="button" {...triggerProps}>{group.label}<ChevronDown /></button>
      <div {...regionProps} hidden={!isOpen}>
        {group.items.map(([label, href]) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={onNavigate}>
            {label}<ArrowUpRight />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef(false);
  const closeMenu = (shouldReturnFocus = true) => { returnFocus.current = shouldReturnFocus; setOpen(false); };

  useEffect(() => { setOpen(false); setOpenGroup(null); }, [pathname]);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 18);
    handler(); window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    const background = Array.from(document.querySelectorAll<HTMLElement>("main, footer, .whatsapp-float, .chatbot-wrap"));
    if (!open) {
      if (returnFocus.current) { returnFocus.current = false; requestAnimationFrame(() => menuButtonRef.current?.focus()); }
      return;
    }
    const desktop = window.matchMedia("(min-width: 1181px)");
    const onResize = () => { if (desktop.matches) closeMenu(false); };
    desktop.addEventListener("change", onResize);
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    background.forEach((element) => { element.inert = true; });
    const focusables = () => Array.from(mobileMenuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []).filter(item => item.getClientRects().length > 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeMenu(); return; }
      if (event.key !== "Tab") return;
      const items = focusables(); if (!items.length) return;
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => focusables()[0]?.focus());
    return () => { desktop.removeEventListener("change", onResize); root.style.overflow = previousOverflow; background.forEach((element) => { element.inert = false; }); window.removeEventListener("keydown", onKeyDown); };
  }, [open]);

  return <header className={`site-header cinematic-header ${scrolled ? "is-scrolled" : ""}`}>
    <div className="header-inner shell" inert={open}>
      <Link href="/" className="brand" aria-label="Truefox AI home"><Image src="/images/truefox-logo.webp" width={620} height={190} alt="Truefox AI Inc." priority sizes="(max-width: 600px) 155px, 190px" /></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link className={pathname === "/" ? "active" : ""} aria-current={pathname === "/" ? "page" : undefined} href="/">Home</Link>
        {navGroups.map((group) => {
          const panelId = `desktop-nav-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          const expanded = openGroup === group.label;
          return <div className={`nav-group${expanded ? " is-open" : ""}`} key={group.label}
            onMouseEnter={() => setOpenGroup(group.label)}
            onMouseLeave={event => {
              if (!event.currentTarget.querySelector(".nav-panel a:focus")) setOpenGroup(null);
            }}
            onBlurCapture={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpenGroup(null);
            }}
            onKeyDown={event => {
              if (event.key === "Escape") {
                setOpenGroup(null);
                event.currentTarget.querySelector("button")?.focus();
              }
            }}>
            <button type="button" aria-expanded={expanded} aria-controls={panelId}
              onClick={event => setOpenGroup(expanded && (event.detail === 0 || !matchMedia("(hover: hover)").matches) ? null : group.label)}
              onKeyDown={event => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                const first = document.getElementById(panelId)?.querySelector("a");
                setOpenGroup(group.label);
                requestAnimationFrame(() => first?.focus());
              }}>{group.label}<ChevronDown /></button>
            <div className="nav-panel" id={panelId} role="group" aria-label={`${group.label} links`}><div className="nav-panel-title"><span>{group.label}</span><i /></div>{group.items.map(([label, href], index) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}><span aria-hidden="true">0{index + 1}</span>{label}<ArrowUpRight /></Link>)}</div>
          </div>;
        })}
        <Link className={pathname === "/contact" ? "active" : ""} aria-current={pathname === "/contact" ? "page" : undefined} href="/contact">Contact</Link>
      </nav>
      <div className="header-actions"><ThemeToggle /><Link href="/request-quote" className="button button-small button-primary">Request a quote<ArrowUpRight /></Link><button ref={menuButtonRef} className="menu-button" onClick={() => open ? closeMenu() : setOpen(true)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>{open ? <CloseIcon /> : <MenuIcon />}</button></div>
    </div>
    <AnimatePresence>{open && <motion.div ref={mobileMenuRef} id="mobile-navigation" className="mobile-menu cinematic-mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation" initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={reduce ? undefined : { opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={reduce ? undefined : { opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
      <div className="mobile-menu-grid shell">
        <div className="menu-tools">
          <ThemeToggle mobile />
          <button type="button" onClick={() => closeMenu()}>Close <CloseIcon /></button>
        </div>
        <nav aria-label="Mobile navigation">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => closeMenu(false)}>Home<ArrowUpRight /></Link>
          {navGroups.map(group => (
            <MobileGroup key={group.label} group={group} pathname={pathname} onNavigate={() => closeMenu(false)} />
          ))}
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => closeMenu(false)}>Contact Us<ArrowUpRight /></Link>
        </nav>
        <div className="mobile-menu-cta">
          <Link href="/request-quote" className="button button-primary" onClick={() => closeMenu(false)}>Request a quote<ArrowUpRight /></Link>
          <a href="mailto:info@truefoxaiinc.com">info@truefoxaiinc.com</a>
        </div>
      </div>
    </motion.div>}</AnimatePresence>
  </header>;
}
