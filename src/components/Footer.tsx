import Link from "next/link";
import { CONTACT, SERVICES, COURSES } from "@/lib/data";
import { LogoMark, BrandName } from "./Logo";
import { Icon } from "./Icon";

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
);

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="CyberDarkRoom — home" className="brand">
              <LogoMark id="bg2" />
              <BrandName />
            </Link>
            <p>CyberDarkRoom is a cybersecurity services and professional training company. We help organizations understand and reduce digital security risks, and help learners build practical cybersecurity knowledge through structured training and safe hands-on labs.</p>
            <span className="chip">Secure. Defend. Empower.</span>
            <div className="footer-contact">
              <span>
                <span className="fc-lbl">Business</span>
                <a href={`mailto:${CONTACT.bizEmail}`}><Icon name="mail" />{CONTACT.bizEmail}</a>
              </span>
              <span>
                <span className="fc-lbl">Training</span>
                <a href={`mailto:${CONTACT.trainEmail}`}><Icon name="mail" />{CONTACT.trainEmail}</a>
              </span>
              <span>
                <span className="fc-lbl">Call / WhatsApp</span>
                <a href="tel:+917331176488"><Icon name="phone" />{CONTACT.phones[0]}</a>
                <a href="tel:+919347172201"><Icon name="phone" />{CONTACT.phones[1]}</a>
              </span>
            </div>
            <div className="chip-row" style={{ marginTop: 14 }}>
              <a className="chip" href={CONTACT.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a className="chip" href={CONTACT.instagram} target="_blank" rel="noopener">Instagram ↗</a>
              <a className="chip" href={CONTACT.youtube} target="_blank" rel="noopener">YouTube ↗</a>
              <a className="chip" href={CONTACT.facebook} target="_blank" rel="noopener">Facebook ↗</a>
              <a className="chip" href={CONTACT.x} target="_blank" rel="noopener">X ↗</a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}<Chevron /></Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Academy</h3>
            <ul>
              <li><Link href="/courses">All Courses<Chevron /></Link></li>
              {COURSES.map((c) => (
                <li key={c.slug}><Link href={`/courses/${c.slug}`}>{c.name}<Chevron /></Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col legal-col">
            <h3>Company</h3>
            <ul>
              <li><Link href="/about">About Us<Chevron /></Link></li>
              <li><Link href="/team">Our Team<Chevron /></Link></li>
              <li><Link href="/blog">Blog &amp; Resources<Chevron /></Link></li>
              <li><Link href="/faq">FAQ<Chevron /></Link></li>
              <li><Link href="/get-started">Get Started<Chevron /></Link></li>
              <li><Link href="/contact">Contact Us<Chevron /></Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} CyberDarkRoom — A Cybersecurity Services &amp; Professional Training Company. All rights reserved.</span>
          <div className="legal-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
