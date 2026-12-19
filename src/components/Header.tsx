"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/lib/data";
import { LogoMark, BrandName } from "./Logo";
import { Btn } from "./Btn";
import { Icon } from "./Icon";

const SERVICE_SUB = SERVICES.map((s) => ({ href: `/services/${s.slug}`, b: s.name, span: s.short.split(" — ")[0].replace(/\.$/, "") }));
const COURSE_SUB = [
  { href: "/courses/ethical-hacking", b: "Ethical Hacking", span: "Fundamentals, reconnaissance and authorized testing" },
  { href: "/courses/web-vapt", b: "Web Application VAPT", span: "Find, validate and report web vulnerabilities" },
  { href: "/courses/api-security", b: "API Security Testing", span: "API architecture, auth and OWASP API risks" },
  { href: "/courses/soc-l1-ai", b: "SOC L1 With AI", span: "Monitor, investigate and respond with AI-assisted workflows" },
];
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function Header() {
  const pathname = usePathname() || "/";
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const hoverRef = useRef<Set<string>>(new Set());
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // close drawer on route change + lock body scroll while open
  useEffect(() => { setDrawerOpen(false); setOpenDrop(null); }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle("drawer-open", drawerOpen);
    if (drawerOpen) closeBtnRef.current?.focus();
    return () => { document.body.classList.remove("drawer-open"); };
  }, [drawerOpen]);

  // Escape closes drawer / dropdown
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setDrawerOpen(false); setOpenDrop(null); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const dropBtn = (key: string, label: string, sub: { href: string; b: string; span: string }[]) => {
    const open = openDrop === key;
    return (
      <div
        className={`nav-item${open ? " open" : ""}`}
        data-drop=""
        onMouseEnter={() => {
          if (window.matchMedia("(hover: hover) and (min-width: 981px)").matches) {
            hoverRef.current.add(key);
            setOpenDrop(key);
          }
        }}
        onMouseLeave={() => {
          if (window.matchMedia("(hover: hover) and (min-width: 981px)").matches) {
            hoverRef.current.delete(key);
            setOpenDrop((cur) => (cur === key ? null : cur));
          }
        }}
      >
        <button
          className="nav-link"
          aria-expanded={open ? "true" : "false"}
          onClick={(e) => {
            e.stopPropagation();
            if (open && hoverRef.current.has(key)) return; // hover already opened it
            setOpenDrop((cur) => (cur === key ? null : key));
          }}
        >
          {label}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
        <div className="drop">
          {sub.map((s) => (
            <Link key={s.href} href={s.href} className={isActive(pathname, s.href) ? "active" : undefined}>
              <b>{s.b}</b><span>{s.span}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  };

  const dGroup = (key: string, label: string, sub: { href: string; b: string; span: string }[]) => {
    const open = openGroup === key;
    return (
      <div className={`d-group${open ? " open" : ""}`} data-dgroup>
        <button className="d-toggle" aria-expanded={open ? "true" : "false"} onClick={() => setOpenGroup((cur) => (cur === key ? null : key))}>
          {label}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
        <div className="d-sub">
          {sub.map((s) => (
            <Link key={s.href} href={s.href}><b>{s.b}</b><span>{s.span}</span></Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <header className="site-header" id="siteHeader">
        <div className="container nav-wrap">
          <Link href="/" aria-label="CyberDarkRoom — home" className="brand">
            <LogoMark id="bg1" />
            <BrandName />
          </Link>

          <nav className="primary-nav" aria-label="Primary">
            <div className="nav-item"><Link href="/" className={`nav-link${isActive(pathname, "/") ? " active" : ""}`}>Home</Link></div>
            <div className="nav-item"><Link href="/about" className={`nav-link${isActive(pathname, "/about") ? " active" : ""}`}>About Us</Link></div>
            {dropBtn("services", "Services", SERVICE_SUB)}
            {dropBtn("courses", "Courses", COURSE_SUB)}
            <div className="nav-item"><Link href="/team" className={`nav-link${isActive(pathname, "/team") ? " active" : ""}`}>Our Team</Link></div>
            <div className="nav-item"><Link href="/blog" className={`nav-link${isActive(pathname, "/blog") ? " active" : ""}`}>Resources</Link></div>
            <div className="nav-item"><Link href="/faq" className={`nav-link${isActive(pathname, "/faq") ? " active" : ""}`}>FAQ</Link></div>
            <div className="nav-item"><Link href="/contact" className={`nav-link${isActive(pathname, "/contact") ? " active" : ""}`}>Contact Us</Link></div>
            <div className="nav-cta"><Btn href="/get-started" variant="primary" size="sm">Get Started <Icon name="arrow" /></Btn></div>
          </nav>

          <button
            className="hamburger"
            aria-label="Open menu"
            aria-expanded={drawerOpen ? "true" : "false"}
            aria-controls="drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className="drawer-backdrop" aria-hidden="true" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer" id="drawer" aria-label="Mobile menu">
        <div className="drawer-head">
          <BrandName />
          <button className="drawer-close" ref={closeBtnRef} aria-label="Close menu" onClick={() => setDrawerOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <nav className="drawer-body" aria-label="Mobile primary">
          <Link className="d-link" href="/">Home</Link>
          <Link className="d-link" href="/about">About Us</Link>
          {dGroup("services", "Services", SERVICE_SUB)}
          {dGroup("courses", "Courses", COURSE_SUB)}
          <Link className="d-link" href="/team">Our Team</Link>
          <Link className="d-link" href="/blog">Resources</Link>
          <Link className="d-link" href="/faq">FAQ</Link>
          <Link className="d-link" href="/contact">Contact Us</Link>
        </nav>
        <div className="drawer-cta">
          <Btn href="/get-started" variant="primary">Get Started</Btn>
          <Btn href="/contact" variant="outline">Talk To Our Experts</Btn>
        </div>
      </aside>
    </>
  );
}
