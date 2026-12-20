import type { IconName } from "./icons";

/* ================= Shared content ================= */

export const BRAND = {
  name: "CyberDarkRoom",
  tagline: "Secure. Defend. Empower.",
  statement: "CyberDarkRoom — A Cybersecurity Services & Professional Training Company.",
  businessPromise: "We help organizations understand and reduce digital security risks through authorized security services.",
  studentPromise: "We help learners build practical cybersecurity knowledge through structured training and safe hands-on labs.",
  intro: "CyberDarkRoom is a cybersecurity-focused organization committed to helping businesses strengthen their digital security while developing the next generation of cybersecurity professionals. We provide security assessment, vulnerability testing, network security, security operations and incident response services. We also offer practical cybersecurity training designed for students, freshers and aspiring security professionals.",
};

export const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "shieldcheck", title: "Security-focused", text: "Our approach is built around protection, risk reduction and sound security practices — not unsupported awards or certifications." },
  { icon: "wrench", title: "Practical training", text: "Lab-based learning with guided exercises in safe, intentionally vulnerable practice environments." },
  { icon: "compass", title: "Industry-oriented", text: "Courses and services are built around the tools, concepts and use cases security teams actually work with." },
  { icon: "lock", title: "Responsible testing", text: "Every engagement runs with written authorization and an agreed scope — without exception." },
];

export const VALUES: { icon: IconName; title: string; text: string }[] = [
  { icon: "shieldcheck", title: "Security first", text: "We prioritize protection, risk reduction and sound security practices in every engagement and every lesson." },
  { icon: "handshake", title: "Integrity", text: "We communicate findings honestly and handle information responsibly." },
  { icon: "refresh", title: "Continuous learning", text: "We keep our services and course content current as threats and tools evolve." },
  { icon: "target", title: "Practical excellence", text: "We focus on useful, measurable outcomes — for clients and for learners." },
  { icon: "lock", title: "Responsible security", text: "We test only with written authorization and a defined scope." },
  { icon: "book", title: "Knowledge sharing", text: "We make cybersecurity education understandable and practical." },
];

export const WHY: { icon: IconName; title: string; text: string }[] = [
  { icon: "shieldcheck", title: "Security-focused approach", text: "Everything starts with protection, risk reduction and sound security practice — not flashy claims." },
  { icon: "wrench", title: "Practical learning and safe labs", text: "Guided exercises in intentionally vulnerable lab environments — never on systems without authorization." },
  { icon: "layers", title: "Industry-relevant course content", text: "Syllabi built around the tools, concepts and use cases security teams actually work with." },
  { icon: "file", title: "Professional documentation", text: "Findings delivered as clear executive summaries and technical reports you can act on." },
  { icon: "users", title: "Mentorship by verified professionals", text: "Learn from practitioners. Instructor profiles are published only with each member\u2019s approval." },
  { icon: "refresh", title: "Continuous improvement", text: "Services and course content are reviewed and updated as threats and tools evolve." },
];

export const WORKFLOW_BIZ = [
  { h: "Consultation", d: "Understand your systems, concerns and goals." },
  { h: "Scope definition", d: "Agree targets, testing window and rules of engagement." },
  { h: "Authorized assessment", d: "Test with written authorization, strictly within scope." },
  { h: "Reporting", d: "Executive summary plus technical findings." },
  { h: "Remediation support", d: "Clear guidance to fix and verify issues." },
  { h: "Retesting (if agreed)", d: "Re-validate fixes and document results." },
];

export const WORKFLOW_STUDENT = [
  { h: "Course selection", d: "Choose the track that matches your goals." },
  { h: "Enrollment", d: "Register and receive batch details." },
  { h: "Fundamentals", d: "Build core security and networking basics." },
  { h: "Guided labs", d: "Practice in safe, intentional lab environments." },
  { h: "Projects", d: "Apply skills to realistic, scoped scenarios." },
  { h: "Assessment", d: "Demonstrate what you have learned." },
  { h: "Career preparation", d: "Portfolio, reporting practice and interview readiness." },
];

export const LABS = [
  { cmd: "nmap -sV -T4 lab.range.local", title: "Lab network reconnaissance", text: "Map and enumerate a deliberately vulnerable lab network, then document the discovered attack surface responsibly.", tools: ["Kali Linux", "Nmap"] },
  { cmd: "zap-cli --quick-scan http://labapp.local", title: "Vulnerable web app assessment", text: "Assess a deliberately vulnerable web application end to end — discovery, safe validation and a professional report.", tools: ["Burp Suite", "OWASP ZAP"] },
  { cmd: "curl -X POST https://api.lab.local/v1/auth", title: "REST API security assessment", text: "Evaluate authentication, authorization and rate limiting on a lab REST API, then write up the findings.", tools: ["Postman", "Swagger"] },
  { cmd: "index=auth | stats count by src_ip", title: "SIEM dashboard & alert triage", text: "Analyze SIEM dashboards, investigate log events and simulate phishing alert triage with threat-intelligence enrichment.", tools: ["Splunk", "Microsoft Sentinel", "VirusTotal"] },
];

export const HERO_LABELS: { label: string; icon: IconName }[] = [
  { label: "VAPT", icon: "shieldcheck" },
  { label: "Ethical Hacking", icon: "lock" },
  { label: "API Security", icon: "layers" },
  { label: "SOC", icon: "network" },
  { label: "Incident Response", icon: "activity" },
  { label: "Cybersecurity Training", icon: "cap" },
];

/* ================= Published contact channels ================= */
export const CONTACT = {
  bizEmail: "cyberdarkroom.in@gmail.com",
  trainEmail: "darkpsycho546@gmail.com",
  phones: ["+91 73311 76488", "+91 93471 72201"],
  whatsapp: ["https://wa.me/917331176488", "https://wa.me/919347172201"],
  linkedin: "https://www.linkedin.com/in/cyber-room-5189ba456/",
  instagram: "https://www.instagram.com/cyberdarkroom",
  youtube: "https://www.youtube.com/@CyberDarkroom",
  facebook: "https://www.facebook.com/profile.php?id=61597586431662",
  x: "https://x.com/cyber_room90",
};

/* ================= Experience chrome content ================= */
export const TICKER = [
  "ALL TESTING IS AUTHORIZED AND SCOPED",
  "UNAUTHORIZED ACCESS IS A CRIME",
  "THREATS DO NOT SLEEP",
  "SECURE // DEFEND // EMPOWER",
  "LEARN THE ATTACK. BUILD THE DEFENCE.",
];

export const SIDES = [
  {
    kick: "FOR BUSINESSES", ghost: "DEFEND", title: "Defend your organization",
    text: BRAND.businessPromise + " From first assessment to retested fixes — with reporting you can act on.",
    items: ["VAPT & ethical hacking, authorized and scoped", "Network, infrastructure and SOC support", "Incident response when it counts"],
    cta: "Secure my business", href: "/contact?type=business",
  },
  {
    kick: "FOR LEARNERS · ETHICALLY", ghost: "ATTACK", title: "Learn to attack — ethically",
    text: BRAND.studentPromise + " Four structured levels, 12 modules each, taught in safe lab environments.",
    items: ["Level 01–04 tracks from fundamentals to SOC", "Hands-on labs in intentionally vulnerable environments", "Mentorship by verified professionals"],
    cta: "Train me", href: "/contact?type=student",
  },
];

export const STATEMENT = "Every system has a weakness. We find it first.";

export const TERM_LINES = [
  { c: "$ whoami", k: "" },
  { c: "cdr // darkroom — authorized testing unit", k: "p" },
  { c: "$ scope --verify", k: "" },
  { c: "[OK] written authorization: VERIFIED", k: "ok" },
  { c: "[OK] rules of engagement: DOCUMENTED", k: "ok" },
  { c: "[▶] testing in progress… report pending", k: "warn" },
];

/* ================= FAQs ================= */
export type Faq = { q: string; a: string };

export const FAQ_BIZ: Record<string, Faq> = {
  vapt: { q: "What is included in a VAPT assessment?", a: "A VAPT engagement includes structured vulnerability assessment and authorized penetration testing across the agreed scope — for example web applications, APIs or infrastructure. You receive an executive summary, a technical vulnerability report, risk ratings with business impact, evidence and proof-of-concept details where safe and appropriate, and remediation recommendations. Retesting results are included when retesting is part of the agreed scope." },
  scope: { q: "How is the testing scope agreed?", a: "Scope is agreed during consultation: targets, environments, the testing window and rules of engagement are documented, and testing begins only after written authorization. This keeps every activity responsible, expected and measurable." },
  report: { q: "Will we receive a technical report?", a: "Yes. Professional documentation is central to how we work: every engagement concludes with clear reporting, including an executive summary for decision-makers and a technical report with findings, risk ratings, evidence and remediation recommendations." },
  retest: { q: "Can you retest after remediation?", a: "Yes — retesting and remediation validation are available when they are included in the agreed scope. Fixes are re-validated and results are documented, so you know exactly what was resolved and what remains." },
  soc: { q: "Do you provide ongoing SOC support?", a: "SOC services can include security monitoring, log analysis, alert investigation and triage, threat-intelligence enrichment and incident escalation. Availability, monitoring hours and the engagement model — advisory, project-based, retainer or managed — are agreed during scoping so boundaries are clear from day one." },
};

export const FAQ_STU: Record<string, Faq> = {
  join: { q: "Who can join the courses?", a: "Courses are designed for students, freshers and career changers who want practical cybersecurity skills. Content starts from fundamentals, so learners from different backgrounds can follow along. Any course-specific requirements will be published with the confirmed course details." },
  prior: { q: "Do I need prior cybersecurity knowledge?", a: "No. Every course opens with fundamentals — for example Introduction to Cybersecurity and Networking Fundamentals — before moving into specialized topics. Final prerequisites are being confirmed and will be published on each course page." },
  labs: { q: "Are practical labs included?", a: "Yes. Learning is lab-based: guided exercises, practical security labs and projects are part of every course. All offensive security exercises run in intentionally vulnerable lab environments or on systems for which written authorization has been granted." },
  tools: { q: "What tools will I learn?", a: "Each course teaches the tools its syllabus uses — for example Kali Linux, Nmap, Burp Suite, Wireshark and OWASP ZAP for Ethical Hacking; Postman, Swagger and Burp Suite for API Security Testing; and Splunk, Microsoft Sentinel and VirusTotal for SOC L1 With AI. The full tool list is published on every course page." },
  fees: { q: "What are the course duration and fees?", a: "Duration, mode, schedule and fees are shown on course pages only after they are confirmed — we do not publish unconfirmed values. Enquire about a course and the team will share the current batch details with you directly." },
  cert: { q: "Is a certificate provided?", a: "Certificate details — including whether a certificate is offered and the exact issuing entity — are being finalized and will be published on each course page once confirmed." },
};

/* ================= Services ================= */
export const ENGAGEMENT_STD = [
  { h: "Written authorization", d: "Testing begins only after written authorization for the agreed scope is in place." },
  { h: "Defined scope & rules", d: "Targets, environments, timing and rules of engagement are documented before work starts." },
  { h: "Clear boundaries", d: "The engagement model — advisory, project-based, retainer or managed — is confirmed during scoping. We do not claim 24/7 monitoring, guaranteed prevention or forensic capabilities unless they are confirmed deliverables for your engagement." },
];

export type Service = {
  slug: string; name: string; full: string; icon: IconName;
  short: string; overview: string;
  cardTitle?: string; cardBlurb?: string;
  problems: string[]; scope: string[]; deliverables: string[];
  faqs: Faq[]; cta: string; seoTitle: string; seoDesc: string;
};

export const SERVICES: Service[] = [
  {
    slug: "vapt",
    name: "VAPT",
    full: "Vulnerability Assessment & Penetration Testing",
    icon: "search",
    cardTitle: "Vulnerability Assessment & Penetration Testing (VAPT)",
    cardBlurb: "Identify security weaknesses in applications, APIs and infrastructure through structured vulnerability assessments and authorized penetration testing.",
    short: "Structured vulnerability assessments and authorized penetration testing across applications, APIs and infrastructure.",
    overview: "Identify security weaknesses in applications, APIs and infrastructure through structured vulnerability assessments and authorized penetration testing — before attackers find them.",
    problems: ["Unknown weaknesses in web applications, APIs and networks", "Unclear risk priorities before remediation", "Security questionnaires or audits that require formal testing evidence", "Fixes that were never validated after deployment"],
    scope: ["Web application VAPT", "Mobile application VAPT, if offered", "API security testing", "Network penetration testing", "Vulnerability assessment", "Security configuration review", "Retesting and remediation validation, if agreed"],
    deliverables: ["Executive summary", "Technical vulnerability report", "Risk ratings and business impact", "Evidence and proof of concept where safe and appropriate", "Remediation recommendations", "Retesting results, if included in scope"],
    faqs: [FAQ_BIZ.vapt, FAQ_BIZ.scope, FAQ_BIZ.report, FAQ_BIZ.retest],
    cta: "Request a VAPT Assessment",
    seoTitle: "VAPT Services — Vulnerability Assessment & Penetration Testing | CyberDarkRoom",
    seoDesc: "Authorized vulnerability assessment and penetration testing for web applications, APIs and networks, with executive and technical reporting, risk ratings and remediation support.",
  },
  {
    slug: "ethical-hacking",
    name: "Ethical Hacking",
    full: "Ethical Hacking Services",
    icon: "terminal",
    cardBlurb: "Assess the security of digital systems through authorized testing and ethical hacking methodologies.",
    short: "Authorized security testing using ethical hacking methodologies — reconnaissance, attack-surface assessment and validation.",
    overview: "Assess the security of digital systems through authorized testing and ethical hacking methodologies, executed within an approved scope by responsible professionals.",
    problems: ["Limited visibility of your real, external attack surface", "Assumptions about perimeter security that have never been tested", "Authentication and access controls trusted but unverified", "A need for evidence-based security validation before launch"],
    scope: ["Security reconnaissance within approved scope", "Attack surface assessment", "Web and network security testing", "Authentication and access-control review", "Security validation and reporting"],
    deliverables: ["Reconnaissance summary within approved scope", "Attack surface assessment", "Web and network security testing findings", "Authentication and access-control review notes", "Security validation report with recommendations"],
    faqs: [FAQ_BIZ.scope, FAQ_BIZ.report, FAQ_BIZ.retest, { q: "Do you test systems without authorization?", a: "No. Responsible security is one of our core values: we test only with written authorization and a defined scope. Unauthorized testing is never performed." }],
    cta: "Discuss Your Security Requirements",
    seoTitle: "Ethical Hacking Services | CyberDarkRoom",
    seoDesc: "Authorized ethical hacking services: reconnaissance within approved scope, attack surface assessment, web and network testing, access-control review and validation reporting.",
  },
  {
    slug: "bug-bounty",
    name: "Bug Bounty & Security Research",
    full: "Bug Bounty & Security Research",
    icon: "bug",
    cardBlurb: "Help organizations improve application security through structured vulnerability research and responsible disclosure.",
    short: "Structured vulnerability research and responsible disclosure support that measurably improves application security.",
    overview: "Help organizations improve application security through structured vulnerability research, validation and responsible disclosure — turning research into fixes.",
    problems: ["Vulnerabilities that keep reappearing despite previous fixes", "No structured way to receive, validate and triage external reports", "Security findings that never translate into actual remediation", "A need for continuous, scoped research on critical applications"],
    scope: ["Attack surface discovery", "Vulnerability research and validation", "Application security assessment", "Responsible disclosure support", "Vulnerability documentation and reporting"],
    deliverables: ["Attack surface overview", "Validated vulnerability reports with severity ratings", "Responsible disclosure coordination support", "Documentation for remediation teams", "Retest notes where agreed"],
    faqs: [{ q: "What is responsible disclosure?", a: "Responsible disclosure is the coordinated process of reporting a vulnerability to the owning organization, allowing time for a fix, and publishing or closing the finding responsibly. We support both sides: validation, severity rating, communication and documentation." }, FAQ_BIZ.scope, FAQ_BIZ.retest, FAQ_BIZ.report],
    cta: "Explore Security Research",
    seoTitle: "Bug Bounty & Security Research Services | CyberDarkRoom",
    seoDesc: "Structured vulnerability research, application security assessment and responsible disclosure support, with validated findings and clear documentation for remediation teams.",
  },
  {
    slug: "network-security",
    name: "Networking & Infrastructure Security",
    full: "Networking & Infrastructure Security",
    icon: "network",
    cardBlurb: "Secure your networks and infrastructure with advanced monitoring, threat detection and proactive security measures.",
    short: "Network, firewall, server and architecture reviews that find weaknesses and harden your infrastructure.",
    overview: "Evaluate network infrastructure and security configurations to identify weaknesses and improve organizational security — from segmentation to server hardening.",
    problems: ["Flat or unclear network segmentation", "Firewall rule sets that have grown organically over years", "Servers running with insecure default configurations", "Access rights that are broader than anyone intends"],
    scope: ["Network security assessment", "Firewall and configuration review", "Network architecture review", "Server security assessment", "Infrastructure hardening recommendations", "Network access-control review"],
    deliverables: ["Network security assessment report", "Firewall and configuration review findings", "Architecture review with segmentation recommendations", "Server security assessment and hardening checklist", "Network access-control review with recommendations"],
    faqs: [FAQ_BIZ.scope, FAQ_BIZ.report, { q: "Do you change our infrastructure during the review?", a: "No. Assessments and reviews are read-only unless a specific change is agreed in scope. Hardening recommendations are documented so your team can apply them in a controlled way." }, FAQ_BIZ.retest],
    cta: "Secure Your Infrastructure",
    seoTitle: "Networking & Infrastructure Security Services | CyberDarkRoom",
    seoDesc: "Network security assessments, firewall and configuration reviews, architecture review, server security assessment, hardening recommendations and access-control review.",
  },
  {
    slug: "soc",
    name: "SOC",
    full: "Security Operations Center (SOC) Services",
    icon: "activity",
    cardTitle: "Security Operations Center (SOC)",
    cardBlurb: "Monitor, detect and respond to threats in real-time with our 24/7 Security Operations Center services.",
    short: "Security monitoring, log analysis, alert investigation and triage to improve visibility and detection.",
    overview: "Improve security visibility through security monitoring, threat detection, alert investigation and incident analysis — with clear escalation paths.",
    problems: ["Alert queues nobody has time to investigate properly", "Logs collected everywhere but analyzed nowhere", "Suspicious activity detected too late", "No consistent, documented escalation path when something looks wrong"],
    scope: ["SIEM implementation support, if offered", "Security monitoring", "Log analysis", "Alert investigation and triage", "Threat intelligence enrichment", "Incident escalation and use-case development"],
    deliverables: ["Monitoring and log-analysis outputs", "Alert investigation and triage reports", "Escalation documentation", "Detection use-case backlog", "Threat-intelligence enrichment notes"],
    faqs: [FAQ_BIZ.soc, FAQ_BIZ.scope, { q: "Which SIEM platforms do you support?", a: "SOC work can include SIEM implementation support where offered. Platform fit — for example Splunk or Microsoft Sentinel — is discussed during consultation and confirmed in scope before any engagement starts." }, FAQ_BIZ.report],
    cta: "Explore SOC Solutions",
    seoTitle: "SOC Services — Monitoring, Detection & Alert Triage | CyberDarkRoom",
    seoDesc: "Security operations support: security monitoring, log analysis, alert investigation and triage, threat-intelligence enrichment and incident escalation with use-case development.",
  },
  {
    slug: "incident-response",
    name: "Incident Response",
    full: "Incident Response Services",
    icon: "siren",
    cardBlurb: "Minimize the impact of security incidents with rapid response, investigation and recovery support.",
    short: "Structured investigation, containment guidance and recovery support when security incidents happen.",
    overview: "Support organizations responding to cybersecurity incidents through structured investigation, containment and recovery guidance — calmly, quickly and methodically.",
    problems: ["A suspected compromise with unclear next steps", "Containment decisions being made under time pressure", "Evidence at risk of being lost or overwritten", "Repeat incidents without root-cause fixes"],
    scope: ["Incident identification and initial assessment", "Threat containment guidance", "Investigation and evidence-preservation coordination", "Digital forensics coordination, if offered", "Recovery support", "Post-incident recommendations"],
    deliverables: ["Initial assessment summary", "Threat containment guidance", "Investigation and evidence-preservation coordination notes", "Recovery support plan", "Post-incident recommendations"],
    faqs: [{ q: "What should we do first when we suspect an incident?", a: "Preserve evidence and contact us through the incident response form with a factual summary: what was observed, when, and which systems are involved. Avoid destructive actions before containment guidance — coordinated evidence preservation makes every later step more reliable." }, FAQ_BIZ.scope, { q: "Do you provide digital forensics?", a: "Digital forensics coordination is provided only where it is offered and confirmed in scope. We do not claim forensic capabilities unless they are a confirmed deliverable for your engagement." }, FAQ_BIZ.report],
    cta: "Contact Incident Response Team",
    seoTitle: "Incident Response Services | CyberDarkRoom",
    seoDesc: "Incident identification and assessment, containment guidance, investigation and evidence-preservation coordination, recovery support and post-incident recommendations.",
  },
];

/* ================= Courses ================= */
export type Course = {
  slug: string; name: string; outcome: string; overview: string;
  objectives: string[]; who: string[]; prereq: string;
  modules: string[]; tools: string[]; projects: string[];
  faqs: Faq[]; seoTitle: string; seoDesc: string;
};

export const COURSES: Course[] = [
  {
    slug: "ethical-hacking",
    name: "Ethical Hacking",
    outcome: "Learn ethical hacking fundamentals, security concepts, reconnaissance, vulnerability discovery and authorized penetration testing.",
    overview: "This course builds a complete foundation: security concepts, networking and Linux fundamentals, then hands-on reconnaissance, scanning, enumeration and web security work in safe lab environments — closing with practical labs and professional reporting.",
    objectives: ["Understand core security concepts and the legal boundaries of ethical hacking", "Run reconnaissance, scanning and enumeration in guided labs", "Discover and document common web vulnerabilities", "Practice reporting and professional documentation"],
    who: ["Students and freshers starting a cybersecurity career", "Career changers moving into security", "IT and networking learners adding security skills", "Anyone who wants structured, lab-based fundamentals"],
    prereq: "Final prerequisites are being confirmed. Early modules start from fundamentals — Introduction to Cybersecurity, Networking and Linux — so you can begin without prior cybersecurity knowledge.",
    modules: ["Introduction to Cybersecurity", "Networking Fundamentals", "Linux Fundamentals", "Ethical Hacking Concepts and Legal Boundaries", "Information Gathering", "Reconnaissance", "Scanning and Enumeration", "Web Security Fundamentals", "Common Vulnerabilities", "Security Tools", "Practical Security Labs", "Reporting and Documentation"],
    tools: ["Kali Linux", "Nmap", "Burp Suite", "Wireshark", "OWASP ZAP"],
    projects: ["Lab network reconnaissance", "Security assessment of a deliberately vulnerable web app", "Vulnerability identification and report preparation"],
    faqs: [FAQ_STU.join, FAQ_STU.prior, FAQ_STU.labs, FAQ_STU.tools, FAQ_STU.fees, FAQ_STU.cert],
    seoTitle: "Ethical Hacking Course — Syllabus & Enrolment | CyberDarkRoom Academy",
    seoDesc: "12-module Ethical Hacking course: fundamentals, networking, Linux, reconnaissance, scanning, web security, tools, practical labs and reporting, taught in safe lab environments.",
  },
  {
    slug: "web-vapt",
    name: "Web Application VAPT",
    outcome: "Learn to identify, validate, document and report web application vulnerabilities using practical security testing methodologies.",
    overview: "A focused course on web application security testing: HTTP and HTTPS mechanics, Burp Suite fundamentals, the OWASP risk areas, hands-on testing of authentication, XSS, SQL injection, file upload and access control — ending with professional security reporting.",
    objectives: ["Work confidently with HTTP(S) and browser developer tools", "Test the OWASP web risk areas using Burp Suite and OWASP ZAP", "Validate findings safely and responsibly", "Write professional VAPT reports"],
    who: ["Learners who completed web fundamentals", "Developers moving into application security", "QA engineers adding security testing skills", "Aspiring VAPT professionals"],
    prereq: "Final prerequisites are being confirmed. The course opens with Web Application Fundamentals and HTTP/HTTPS, so basic computer and web literacy is enough to start.",
    modules: ["Web Application Fundamentals", "HTTP and HTTPS", "Browser Developer Tools", "Burp Suite Fundamentals", "OWASP Web Security Risks", "Authentication and Authorization", "Cross-Site Scripting (XSS)", "SQL Injection Fundamentals", "File Upload Vulnerabilities", "Access Control Testing", "Business Logic Vulnerabilities", "Security Reporting"],
    tools: ["Burp Suite", "OWASP ZAP", "Nmap", "Kali Linux", "Browser developer tools"],
    projects: ["Test a lab application", "Assess authentication and access control", "Validate a finding safely", "Write a professional VAPT report"],
    faqs: [FAQ_STU.prior, FAQ_STU.labs, FAQ_STU.tools, FAQ_STU.fees, FAQ_STU.cert, FAQ_STU.join],
    seoTitle: "Web Application VAPT Course | CyberDarkRoom Academy",
    seoDesc: "12-module Web Application VAPT course: HTTP, Burp Suite, OWASP risks, XSS, SQL injection, file upload, access control, business logic and professional security reporting.",
  },
  {
    slug: "api-security",
    name: "API Security Testing",
    outcome: "Understand API architecture, authentication, authorization and common API security weaknesses.",
    overview: "A practical course on modern API security: REST architecture, HTTP methods, JSON structures, API authentication and JWT, then authorization testing, the OWASP API risk areas including broken object level authorization and rate limiting — closing with vulnerability reporting.",
    objectives: ["Understand REST API architecture, HTTP methods and JSON structures", "Test API authentication, JWT and authorization", "Map the OWASP API risk areas, including BOLA and rate limiting", "Report API vulnerabilities clearly"],
    who: ["Backend and frontend developers", "QA and automation engineers", "Learners building on web fundamentals", "Aspiring API security testers"],
    prereq: "Final prerequisites are being confirmed. The course starts with API Fundamentals and REST architecture, so basic web knowledge is enough to begin.",
    modules: ["API Fundamentals", "REST API Architecture", "HTTP Methods and Status Codes", "JSON and Request Structures", "API Authentication", "JWT Fundamentals", "Authorization Testing", "OWASP API Security Risks", "Broken Object Level Authorization", "Rate Limiting", "API Security Testing", "API Vulnerability Reporting"],
    tools: ["Postman", "Burp Suite", "OWASP ZAP", "Swagger", "curl"],
    projects: ["REST API assessment in a lab", "Authentication and authorization validation", "Rate-limit review", "API security report"],
    faqs: [FAQ_STU.prior, FAQ_STU.labs, FAQ_STU.tools, FAQ_STU.fees, FAQ_STU.cert, FAQ_STU.join],
    seoTitle: "API Security Testing Course | CyberDarkRoom Academy",
    seoDesc: "12-module API Security Testing course: REST architecture, API authentication, JWT, authorization testing, OWASP API risks, BOLA, rate limiting and vulnerability reporting.",
  },
  {
    slug: "soc-l1-ai",
    name: "SOC L1 With AI",
    outcome: "Learn SOC fundamentals and develop skills to monitor, investigate and respond to security alerts with AI-assisted workflows.",
    overview: "A defensive-security course for aspiring SOC analysts: cybersecurity and networking fundamentals, operating system logs, SIEM fundamentals, log monitoring, alert investigation and incident classification — with AI-assisted workflows and clear verification habits.",
    objectives: ["Understand SOC roles, SIEM fundamentals and log sources", "Monitor, investigate and classify alerts", "Apply threat intelligence and incident handling", "Use AI-assisted SOC workflows with verification"],
    who: ["Students targeting SOC Analyst L1 roles", "IT support and networking staff moving to security operations", "Career changers starting in defensive security", "Learners curious about AI-assisted analysis"],
    prereq: "Final prerequisites are being confirmed. The course starts with Introduction to SOC and Cybersecurity Fundamentals, so no prior SOC experience is needed.",
    modules: ["Introduction to SOC", "Cybersecurity Fundamentals", "Networking for SOC", "Operating System Logs", "SIEM Fundamentals", "Log Monitoring", "Alert Investigation", "Incident Classification", "Threat Intelligence", "Security Incident Handling", "AI-Assisted SOC Workflows", "SOC Reporting and Documentation"],
    tools: ["Splunk", "Microsoft Sentinel", "Wireshark", "VirusTotal", "Selected AI-assisted analysis tools"],
    projects: ["SIEM dashboard analysis", "Log investigation", "Phishing alert triage simulation", "Threat-intelligence enrichment and incident documentation"],
    faqs: [FAQ_STU.join, FAQ_STU.prior, FAQ_STU.labs, FAQ_STU.tools, FAQ_STU.fees, FAQ_STU.cert],
    seoTitle: "SOC L1 With AI Course — Analyst Training | CyberDarkRoom Academy",
    seoDesc: "12-module SOC L1 With AI course: SOC fundamentals, networking, OS logs, SIEM, log monitoring, alert investigation, incident classification and AI-assisted SOC workflows.",
  },
];

/* ================= Blog ================= */
export const BLOG_CATS = ["Web Security", "API Security", "Bug Bounty", "SOC", "Networking", "Career"];

export type Article = { slug: string; cat: string; title: string; excerpt: string; body: string[] };

export const ARTICLES: Article[] = [
  {
    slug: "owasp-top-10-explained", cat: "Web Security", title: "The OWASP Top 10, explained",
    excerpt: "What the OWASP Top 10 is, why it matters, and how to use it as a practical checklist rather than a scorecard.",
    body: ["The OWASP Top 10 is a widely referenced list of the most significant web application security risks. It groups real-world weaknesses — such as broken access control, cryptographic failures, injection and security misconfiguration — into categories that teams can actually work against. It is not a standard you pass or fail; it is a shared vocabulary for risk.",
      "For teams, the Top 10 is most useful as a checklist across three moments: when designing features (does this endpoint enforce authorization?), when testing (does our VAPT scope cover each category?), and when training (does every developer recognize broken access control?). Every course at the CyberDarkRoom Academy grounds its web modules in these risk areas.",
      "The practical takeaway: treat the list as a starting point for conversation, not a finish line. A focused assessment, a clear remediation plan and a retest will do more for your security posture than the category names alone."],
  },
  {
    slug: "secure-authentication-basics", cat: "Web Security", title: "Secure authentication basics",
    excerpt: "The fundamentals that almost every web application gets wrong at least once: password storage, sessions, MFA and rate limiting.",
    body: ["Authentication is the front door of every application, and the fundamentals are well known: store passwords using salted, slow hashing algorithms; never log credentials or session tokens; expire sessions and invalidate them on logout; and enforce multi-factor authentication where the risk justifies it.",
      "Two areas deserve extra care. First, rate limiting and lockouts on login, reset and registration endpoints — without them, credential stuffing stays cheap for attackers. Second, password reset flows: a reset link that does not expire, or a reset that reveals whether an account exists, quietly undermines everything else you built.",
      "If you take one habit from this article, make it this: review authentication and access control as a pair. The Academy\u2019s Web Application VAPT course dedicates full modules to both, because in real assessments they fail together."],
  },
  {
    slug: "api-authentication-explained", cat: "API Security", title: "API authentication, explained",
    excerpt: "API keys, tokens and JWTs — what they are, how they differ, and the mistakes that turn them into liabilities.",
    body: ["API authentication answers one question: which client is making this request? The common mechanisms are API keys (simple identifiers, best for low-risk server-to-server use), OAuth 2.0 tokens (delegated access with scopes and expiry) and JWTs (signed, self-describing tokens that carry claims).",
      "A JWT has three parts — header, payload and signature — separated by dots. The signature is what makes it trustworthy; the payload is only encoded, not encrypted. That means two rules follow immediately: never put secrets in a JWT payload, and always verify the signature and expiry on the server.",
      "The most common real-world failures are cosmetic: tokens that never expire, signatures accepted with the algorithm chosen by the client, and secrets committed to source control. The API Security Testing course practices exactly these scenarios in a lab REST API."],
  },
  {
    slug: "authorization-testing-fundamentals", cat: "API Security", title: "Authorization testing fundamentals",
    excerpt: "Authentication says who you are. Authorization decides what you may do — and it is where the most serious API bugs live.",
    body: ["Authentication and authorization are different controls, and confusing them is the root of many severe findings. Authentication establishes identity; authorization decides whether that identity may perform the action. An API can authenticate every request perfectly and still leak every record it owns.",
      "The classic weakness is broken object level authorization (BOLA, also known as IDOR): requests that trust an identifier supplied by the client. The test pattern is simple — as two authorized users, capture the same request and swap the object identifiers. If user B receives user A\u2019s data, the object-level check is missing.",
      "Practice this pattern against vertical escalation too: can a standard user reach admin endpoints? These exercises must run in intentionally vulnerable labs or systems with written authorization — a rule the Academy treats as non-negotiable."],
  },
  {
    slug: "responsible-disclosure-explained", cat: "Bug Bounty", title: "Responsible disclosure, explained",
    excerpt: "How coordinated vulnerability disclosure works, and why a clear policy protects both researchers and organizations.",
    body: ["Responsible (or coordinated) disclosure is the process of reporting a vulnerability to the organization that owns the affected system, giving them time to remediate, and only then publishing or closing the finding. It replaces public drama with a timeline both sides can rely on.",
      "A good disclosure policy is short and concrete: what is in scope, what is explicitly excluded, how to submit a report safely, expected response times, and a safe-harbor statement that good-faith research will not be met with legal threats. With those elements, researchers report more and organizations learn sooner.",
      "For organizations receiving reports, the discipline that matters most is triage: validate quickly, assign a severity, communicate status, and close the loop with a retest. Structured disclosure support is exactly what our Bug Bounty & Security Research service provides."],
  },
  {
    slug: "how-to-write-a-good-security-report", cat: "Bug Bounty", title: "How to write a good security report",
    excerpt: "A finding that cannot be reproduced cannot be fixed. Structure your reports so remediation teams can act immediately.",
    body: ["Every useful security report contains the same skeleton: a one-line summary; the affected asset and parameter; a severity rating with justification; exact steps to reproduce; impact explained in business terms; and a remediation recommendation. Evidence — screenshots, request/response pairs — belongs next to the step it proves.",
      "Write for the reader who will fix the issue. Redact secrets from evidence, keep payloads minimal, and prefer \u201cuser B can read user A\u2019s invoice by changing the ID\u201d over exploit-framework jargon. A report is persuasive when the impact is undeniable and the reproduction is boring.",
      "Reporting is treated as a first-class skill across the Academy: every course closes with documentation and report preparation, because in professional work the report is the deliverable."],
  },
  {
    slug: "soc-analyst-l1-roadmap", cat: "SOC", title: "The SOC Analyst L1 roadmap",
    excerpt: "A realistic path into tier-one security operations: fundamentals first, then SIEM, then disciplined triage.",
    body: ["A credible SOC L1 roadmap starts with fundamentals: networking (TCP/IP, DNS, common protocols), operating system basics and where Windows and Linux keep their logs. Analysts who skip this layer plateau quickly, because every alert is ultimately a story about packets and processes.",
      "The second stage is the SIEM: understand what log sources feed it, how searches and dashboards work, and what a healthy baseline looks like. The third stage is triage discipline — prioritize by severity and context, enrich with threat intelligence, document every decision, and escalate cleanly with evidence.",
      "AI tools increasingly assist each of these steps, and our SOC L1 With AI course teaches them with one standing rule: AI output is a lead, not evidence. Verify everything against the raw logs before you escalate or write it down."],
  },
  {
    slug: "log-analysis-and-alert-triage-basics", cat: "SOC", title: "Log analysis and alert triage basics",
    excerpt: "Logs tell the truth slowly. Here is how to read them methodically and triage alerts without drowning.",
    body: ["Log analysis starts with sources: authentication logs, web server access logs, endpoint process logs, DNS and firewall records. Learn what \u201cnormal\u201d looks like for each — successful logins per hour, typical user agents, ordinary outbound destinations — because anomaly detection is meaningless without a baseline.",
      "Triage is a repeatable loop: read what the alert actually asserts, gather context around the event (user, host, history), enrich with threat intelligence, decide — true positive, false positive or inconclusive — and document the decision and its evidence. Consistency beats brilliance: an average analyst who documents everything outperforms a brilliant one who does not.",
      "The habit that separates L1 candidates: write every escalation as a story with timestamps and artifacts. Your L2 and L3 colleagues, and your future self, will be able to pick it up in minutes."],
  },
  {
    slug: "tcp-ip-dns-ports-protocols", cat: "Networking", title: "TCP/IP, DNS, ports and protocols",
    excerpt: "The small set of networking concepts that security work relies on daily — explained the practical way.",
    body: ["Most security conversations rest on a handful of networking ideas. TCP/IP moves data in packets between hosts; ports distinguish services on the same host — 22 for SSH, 53 for DNS, 80 and 443 for web; protocols define how each conversation is structured. Nearly every finding you will ever report reduces to one of these behaving in a way nobody intended.",
      "DNS deserves special attention: it translates names to addresses, and it is involved in almost everything — content delivery, load balancing, and regrettably, exfiltration and command-and-control channels. Knowing what a normal resolution flow looks like makes abnormal ones obvious.",
      "If you are starting out, build this layer deliberately: the Academy\u2019s courses open with networking modules for exactly this reason — security tooling makes sense only once the traffic it inspects does."],
  },
  {
    slug: "network-security-fundamentals", cat: "Networking", title: "Network security fundamentals",
    excerpt: "Segmentation, least privilege, configuration hygiene and monitoring — the four habits that keep networks defensible.",
    body: ["Strong network security is not one product; it is four habits applied consistently. Segmentation divides the network so a compromise in one zone cannot quietly reach another. Least privilege keeps firewall rules, accounts and access lists as narrow as the business actually requires.",
      "Configuration hygiene covers the unglamorous majority: servers without default credentials, services you deliberately turned off, firmware and patches applied on a schedule. Finally, monitoring closes the loop — logs collected, reviewed and alerted on, so the other three habits are verified rather than assumed.",
      "Our Networking & Infrastructure Security service reviews each of these layers in order, because findings in one layer usually explain weaknesses in the next."],
  },
  {
    slug: "cybersecurity-learning-roadmap", cat: "Career", title: "A practical cybersecurity learning roadmap",
    excerpt: "How to go from curious to capable: fundamentals first, one track chosen deliberately, labs and write-ups as proof.",
    body: ["The roadmap that works is boring and effective. First, fundamentals: networking, operating systems and Linux, plus scripting basics. Second, choose one track deliberately — offensive (web and API testing), defensive (SOC and analysis) or governance — and go deep instead of sampling everything.",
      "Third, practice in safe environments: intentionally vulnerable labs and guided exercises, never systems without authorization. Fourth, publish what you learn — a short write-up per lab demonstrates skill better than a list of course names, because writing forces understanding.",
      "The Academy\u2019s two workflows mirror this: fundamentals, then guided labs, then projects, then assessment and career preparation. Pick a course that matches your track, and let the structure carry you."],
  },
  {
    slug: "portfolio-projects-and-interview-preparation", cat: "Career", title: "Portfolio projects and interview preparation",
    excerpt: "What hiring managers actually look for: documented lab work, honest write-ups and a responsible-security mindset.",
    body: ["Portfolios beat claims. A home lab with three documented projects — a network reconnaissance exercise, a web application assessment against a deliberately vulnerable app, a triage write-up from simulated alerts — tells a hiring manager more than any adjective in a CV.",
      "Structure each write-up like a professional report: objective, scope, methodology, findings and lessons learned. Interviewers routinely ask you to walk through one; being able to explain what you did, why, and what you would do differently is the actual test.",
      "Finally, prepare to talk about responsibility: written authorization, defined scope and safe labs. Teams hire people they can trust with access — demonstrating that mindset early is a genuine differentiator."],
  },
];

/* ================= Site meta ================= */
export const SITE_URL = "https://cyberdarkroom.example";

export function slugToService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
export function slugToCourse(slug: string) {
  return COURSES.find((c) => c.slug === slug);
}
export function slugToArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
