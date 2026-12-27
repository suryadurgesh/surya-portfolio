import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Bot, Braces,
  Check, ChevronDown, Cloud, Copy, Database, ExternalLink, FileDown,
  Mail, Menu, Moon, Network,
  ShieldCheck, Sparkles, Sun, Workflow, X,
} from "lucide-react";

type Project = {
  id: string; title: string; eyebrow: string; summary: string; problem: string;
  approach: string[]; components: string[]; evidence: string; classification: string;
};

const projects: Project[] = [
  {
    id: "employee-master", title: "Employee Master Integration", eyebrow: "SFTP · CSV / XML · Employee data",
    summary: "A file-based employee master integration from an HR source to a workforce management target, with validation, transformation and controlled file delivery.",
    problem: "Employee records need to be ingested consistently, checked for mandatory information and transformed into the target structure before delivery.",
    approach: [
      "Configured SFTP-based CSV ingestion and converted CSV content to XML using the source XSD.",
      "Validated the XML structure and filtered active employee records; used Content Modifier to reconstruct the XML root after filtering.",
      "Built graphical Message Mapping between source and target XSDs, including concatenation, lowercase, fixed-value and constant-value transformations.",
      "Configured dynamic output filenames and SFTP receiver connectivity; tested positive and negative paths and reviewed MPL error details.",
    ],
    components: ["SFTP sender / receiver", "CSV to XML", "XML validation", "Content Modifier", "Message Mapping", "Groovy exposure", "Exception handling"],
    evidence: "All 10 documented test cases passed, including a negative scenario for a missing mandatory employee identifier.", classification: "Independently developed POC",
  },
  {
    id: "customer-registration", title: "Customer Registration Integration", eyebrow: "REST / HTTPS · JSON · Validation",
    summary: "A synchronous REST-based integration for bulk customer-registration requests, with record-level validation, duplicate detection and partial processing.",
    problem: "A bulk registration request can contain valid and invalid customer records. The flow needs to validate each record, avoid duplicate registrations and return a consistent response.",
    approach: [
      "Configured an HTTPS Sender, JSON-to-XML conversion, XSD-based structural validation and an Iterating Splitter for individual customer records.",
      "Implemented Groovy business validation for mandatory fields and permitted customer types, with record-level error codes and conditional routing.",
      "Used SAP CPI Data Store Get and conditional routing for duplicate detection before forwarding records.",
      "Applied graphical Message Mapping and HTTP Request Reply; wrote success audit data only after receiver confirmation.",
      "Added standardized responses, UUID-based correlation tracking and Exception Subprocess handling.",
    ],
    components: ["HTTPS Sender", "JSON to XML", "XSD validation", "Iterating Splitter", "Groovy", "Data Store", "Message Mapping", "HTTP Request Reply"],
    evidence: "Designed and tested as a portfolio proof of concept. It demonstrates record-level validation, duplicate checks and partial-processing patterns.", classification: "Independently developed POC",
  },
  {
    id: "po-status", title: "SOAP Purchase Order Status Integration", eyebrow: "SOAP 1.1 · WSDL contract · Batch processing",
    summary: "A synchronous contract-first SOAP request-response flow that processes multiple purchase-order status requests through SAP Cloud Integration to a mock SOAP backend.",
    problem: "A procurement request may contain multiple purchase orders. Each item needs validation and backend processing, while the caller receives one consolidated response with item-level outcomes.",
    approach: [
      "Designed the SOAP 1.1 request-response interface using a contract-first WSDL and validated XML against the service contract.",
      "Stored batch context before using General Splitter to process purchase orders individually.",
      "Used Groovy for purchase-order validation and Router branches for valid and invalid records, including validation-failure result construction.",
      "Mapped valid backend requests and used Request Reply with a mock SOAP backend; constructed success results from backend responses.",
      "Used Gather to consolidate individual outcomes and implemented SOAP Fault handling through an Exception Subprocess.",
    ],
    components: ["SOAP 1.1", "WSDL", "XML validation", "General Splitter", "Groovy", "Router", "Message Mapping", "Request Reply", "Gather", "Exception Subprocess"],
    evidence: "A 10-purchase-order sample produced 7 successful and 3 failed record outcomes. This is a POC test result, not a production metric.", classification: "Independently developed POC",
  },
];


const capabilityGroups = [
  {
    title: "SAP Integration Platform",
    icon: Workflow,
    items: [
      "SAP Cloud Integration (SAP CPI)",
      "SAP BTP Integration Suite",
      "iFlow Development",
      "Integration Lifecycle",
      "Interface Design",
      "Requirement Analysis",
    ],
  },
  {
    title: "Adapters & Connectivity",
    icon: Network,
    items: [
      "HTTPS / HTTP",
      "REST APIs",
      "SOAP",
      "OData",
      "SFTP",
      "AS2",
      "IDoc",
      "Mail",
      "ProcessDirect",
    ],
  },
  {
    title: "iFlow Development & Processing",
    icon: Braces,
    items: [
      "Graphical Message Mapping",
      "Groovy Scripting — Working Knowledge",
      "Content Modifier",
      "Router & Filter",
      "Splitter & Gather",
      "Request Reply",
      "Data Store",
      "Custom Headers",
      "Exchange Properties",
      "Exception Subprocess",
    ],
  },
  {
    title: "Data Transformation & Formats",
    icon: Database,
    items: [
      "XML",
      "JSON",
      "CSV",
      "XML Schema (XSD)",
      "WSDL",
      "XPath",
      "Value Mapping",
      "XML to JSON / CSV to XML",
      "Payload Enrichment",
      "Data Validation",
    ],
  },
  {
    title: "Monitoring & Operations",
    icon: Activity,
    items: [
      "Message Processing Monitoring",
      "Integration Troubleshooting",
      "Message Log Analysis",
      "Exception Handling",
      "Integration Testing",
      "Deployment Support",
      "Retry Configuration",
      "SAP Cloud ALM",
      "Environment Support — QA / PPD / PROD",
    ],
  },
  {
    title: "Enterprise Integration Landscape",
    icon: Cloud,
    items: [
      "SAP S/4HANA",
      "SAP MDG",
      "SAP EWM",
      "SAP GTS",
      "ServiceNow",
      "LIMS",
      "WCS",
      "OneNetwork",
      "Advanced Event Mesh — Exposure",
    ],
  },
];


const enterpriseSystems = ["SAP S/4HANA", "SAP MDG", "SAP EWM", "WCS", "OneNetwork", "ServiceNow", "Advanced Event Mesh"];


const flowSteps = [
  { title: "Receive", sub: "HTTPS · SOAP · SFTP", icon: Cloud },
  { title: "Validate", sub: "Headers · Payload · Rules", icon: ShieldCheck },
  { title: "Transform", sub: "Mapping · Groovy · XML / JSON", icon: Braces },
  { title: "Route", sub: "Conditions · Process calls", icon: Network },
  { title: "Deliver", sub: "API · OData · SFTP", icon: Database },
];


const experienceBullets = [
  "Worked on 11 SAP CPI interfaces across enterprise integration scenarios involving warehouse operations, supply chain collaboration, master data replication, laboratory quality management, invoice processing and customs integration.",
  "Gained development experience across 5–6 SAP CPI interfaces, alongside contributions to additional interface development activities involving technical design, iFlow configuration, testing and troubleshooting.",
  "Participated in requirement analysis, IFS review, mapping analysis, ITS preparation and review, integration testing, deployment support and technical documentation.",
  "Worked with SAP S/4HANA, SAP MDG, SAP EWM, SAP GTS and non-SAP platforms including OneNetwork, ServiceNow, Warehouse Control Systems, LIMS and external partner applications.",
  "Developed and supported integration flows using HTTPS, HTTP/REST, SOAP, OData, SFTP, IDoc and AS2 adapters across synchronous and asynchronous scenarios.",
  "Implemented message transformations using graphical Message Mapping, XML/JSON conversion, XSD validation, XPath, Value Mapping, payload enrichment, routing, splitting and message aggregation.",
  "Used Groovy scripting for payload processing, data validation, custom headers, exchange properties and message metadata extraction; worked with Content Modifier, Router, Filter, Request Reply, Data Store and Exception Subprocess.",
  "Worked with SAP Advanced Event Mesh publisher/subscriber patterns, queue-based messaging and redelivery mechanisms; gained exposure to API Management, OAuth 2.0 and SAP Cloud Connector.",
  "Supported monitoring, troubleshooting and deployment across QA, PPD and PROD, including message-processing analysis, error investigation and issue-resolution coordination."
];


const aiCapabilities = [
  { title: "Requirement understanding", text: "Breaks business requirements into confirmed details, assumptions and open questions before design begins." },
  { title: "Integration approach", text: "Supports exploration of source and target context, connectivity, adapter choices and iFlow design options." },
  { title: "Build assistance", text: "Acts as a development companion for mapping, Groovy questions, processing steps and error-handling discussions." },
  { title: "Troubleshooting & review", text: "Helps structure root-cause investigation and review integration approaches, gaps and design considerations." },
  { title: "Learning & POC work", text: "Supports technical learning and structured development of SAP CPI practice scenarios and POCs." },
];

function App() {
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>("employee-master");
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeCapability, setActiveCapability] = useState<string | null>(null);
  const email = "suryadurgeshreddy@gmail.com";
  const visibleProjects = useMemo(() => projects, []);

  useEffect(() => { document.documentElement.classList.toggle("light-mode", !dark); }, [dark]);
  useEffect(() => {
    const ids = ["home", "about", "capabilities", "projects", "experience", "certifications", "ai-assistant", "education", "contact"];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); }), { rootMargin: "-25% 0px -65% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };
  const nav = [["about", "About"], ["capabilities", "Skills"], ["projects", "Projects"], ["experience", "Experience"], ["certifications", "Certifications"], ["ai-assistant", "AI initiative"], ["contact", "Contact"]];

  return <div className={dark ? "site dark" : "site light"}>
    <div className="topline"><span>INTEGRATION ENGINEERING</span><span className="availability"><i /> OPEN TO THE RIGHT OPPORTUNITY</span></div>
    <header className="header">
      <a href="#home" className="brand" onClick={() => setMobileOpen(false)}><img className="brand-photo" src="/surya-profile.webp" alt="Surya Durgesh"/><span>Surya Durgesh<small>SAP Integration Developer</small></span></a>
      <nav className={mobileOpen ? "nav open" : "nav"}>{nav.map(([id, label]) => <a key={id} href={`#${id}`} className={activeSection === id ? "active" : ""} onClick={() => setMobileOpen(false)}>{label}</a>)}<a className="nav-resume" href="/Surya-Durgesh-Resume.pdf" download>Resume <FileDown size={14}/></a></nav>
      <div className="header-actions"><button className="icon-button" aria-label="Toggle colour theme" onClick={() => setDark(v => !v)}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button><button className="icon-button mobile-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X size={19}/> : <Menu size={19}/>}</button></div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> SAP BTP · CLOUD INTEGRATION · INDIA</div>
          <h1>Connecting<br/><em>systems.</em><br/>Moving <span className="accent">business</span><br/>forward.</h1>
          <p className="hero-lead">I'm <strong>Surya Durgesh</strong>, an SAP CPI / SAP Integration Suite Developer with 2.5 years of overall IT experience, including 2+ years at Accenture, working with SAP Cloud Integration, iFlow development and enterprise application connectivity.</p>
          <div className="hero-ctas"><a className="button primary" href="#projects">Explore my work <ArrowDown size={16}/></a><a className="button secondary" href="/Surya-Durgesh-Resume.pdf" download>Download resume <FileDown size={16}/></a></div>
          <div className="hero-meta"><span><i className="pulse"/> India</span><span>2.5 years overall IT experience</span><span>Accenture · AstraZeneca project</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of connected enterprise systems"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="connector connector-one"/><div className="connector connector-two"/><div className="node node-source"><Cloud size={22}/><span>SOURCE</span></div><div className="node node-core"><Workflow size={28}/><b>iFlow</b><small>Cloud Integration</small></div><div className="node node-target"><Database size={22}/><span>TARGET</span></div><div className="art-caption"><span>DESIGN · TRANSFORM · DELIVER</span></div></div>
      </section>

      <section className="ticker" aria-label="Technical skills and enterprise platforms"><div className="ticker-track"><span>SAP BTP INTEGRATION SUITE</span><b className="ticker-dot" aria-hidden="true">●</b><span>SAP CLOUD INTEGRATION / CPI</span><b className="ticker-dot" aria-hidden="true">●</b><span>IFLOW DEVELOPMENT</span><b className="ticker-dot" aria-hidden="true">●</b><span>GROOVY SCRIPTING</span><b className="ticker-dot" aria-hidden="true">●</b><span>MESSAGE MAPPING</span><b className="ticker-dot" aria-hidden="true">●</b><span>HTTPS · REST · SOAP · ODATA</span><b className="ticker-dot" aria-hidden="true">●</b><span>SFTP · AS2</span><b className="ticker-dot" aria-hidden="true">●</b><span>SAP S/4HANA · SAP MDG</span><b className="ticker-dot" aria-hidden="true">●</b><span>SAP EWM · WCS</span><b className="ticker-dot" aria-hidden="true">●</b><span>ONENETWORK · SERVICENOW</span><b className="ticker-dot" aria-hidden="true">●</b><span>EXCEPTION HANDLING · MONITORING</span><b className="ticker-dot" aria-hidden="true">●</b><span>INTEGRATION TESTING · TROUBLESHOOTING</span></div></section>

      <section className="section section-wrap about-section" id="about"><div className="section-heading"><span className="section-no">PROFILE</span><h2>Integration is more<br/><em>than connecting endpoints.</em></h2></div><div className="about-grid"><div className="about-intro"><p className="large-copy">It's about understanding how business systems communicate, how data should move, and what happens when something goes wrong.</p><p className="muted-copy">I'm an Application Development Associate at Accenture, working as an SAP CPI / Integration Developer on an AstraZeneca integration project. My experience spans interface development and support, adapter connectivity, message transformation, Groovy-based processing, integration testing, monitoring and technical documentation. Alongside project work, I independently developed three SAP CPI proof-of-concepts covering SFTP, REST and SOAP integration patterns.</p><a className="text-link" href="#experience">Explore my experience <ArrowUpRight size={15}/></a></div><div className="profile-facts"><div><span>FOCUS</span><p>Current platform</p><b>SAP BTP Integration Suite</b></div><div><span>ROLE</span><p>Professional discipline</p><b>Enterprise application integration</b></div><div><span>EDUCATION</span><p>Qualification</p><b>B.E. Electronics & Communication</b></div><div><span>METHOD</span><p>Working approach</p><b>Understand · Build · Test · Improve</b></div></div></div></section>

      <section className="section section-wrap capabilities-section" id="capabilities"><div className="section-heading split-heading"><div><span className="section-no">TECHNICAL TOOLKIT</span><h2>Capabilities &<br/><em>working knowledge.</em></h2></div><p className="muted-copy heading-note">A practical snapshot of the tools, concepts and activities I have worked with. The wording distinguishes hands-on experience from exposure and working knowledge.</p></div><div className="capability-grid">{capabilityGroups.map(group => { const Icon = group.icon; return <article className={`capability-card glass-tile ${activeCapability === group.title ? "tile-active" : ""}`} key={group.title} role="button" tabIndex={0} aria-pressed={activeCapability === group.title} onClick={() => setActiveCapability(activeCapability === group.title ? null : group.title)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveCapability(activeCapability === group.title ? null : group.title); } }}><div className="cap-top"><Icon size={21}/><span className="tile-hint">{activeCapability === group.title ? "SELECTED" : "EXPLORE"}</span></div><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>; })}</div><div className="systems-panel"><div><span className="detail-label">CONNECTED ENTERPRISE LANDSCAPE</span><p>Systems and platforms encountered across integration scenarios</p></div><div className="system-tags">{enterpriseSystems.map(system => <a key={system} href="#experience" title={`See experience involving ${system}`}>{system}</a>)}</div></div><div className="tools-strip"><span>CONCEPTUAL KNOWLEDGE / KT EXPOSURE</span><b>Trading Partner Management (TPM)</b><b>Message Implementation Guidelines (MIGs)</b><b>Mapping Guidelines (MAGs)</b><b>SAP Integration Advisor</b><b>SAP API Management</b><b>SAP Joule / AI capabilities</b></div></section>

      <section className="architecture section-wrap"><div className="architecture-head"><div><span className="section-no">INTEGRATION LIFECYCLE</span><h2>From source to <em>destination.</em></h2></div><p>A conceptual view of common integration stages and building blocks.</p></div><div className="flowline">{flowSteps.map((step, i) => { const Icon = step.icon; return <div className="flow-step glass-tile" key={step.title} tabIndex={0} role="group" aria-label={`${step.title}: ${step.sub}`}><div className="flow-icon"><Icon size={20}/></div><b>{step.title}</b><small>{step.sub}</small>{i < flowSteps.length - 1 && <ArrowRight className="flow-arrow" size={17}/>}</div>; })}</div><div className="architecture-foot"><span><i/> ILLUSTRATIVE INTEGRATION PATTERN</span><span>VALIDATE → TRANSFORM → ROUTE → MONITOR</span></div></section>

      <section className="section section-wrap work-section" id="projects"><div className="section-heading split-heading"><div><span className="section-no">INDEPENDENT PROJECTS</span><h2>Practical work.<br/><em>Clear engineering.</em></h2></div><p className="muted-copy heading-note">Three independently developed portfolio proof-of-concepts, documented around their business scenario, implementation approach and test evidence. These are personal projects, separate from Accenture client delivery.</p></div><div className="project-list">{visibleProjects.map(p => <article className={`project-card ${expanded === p.id ? "expanded" : ""}`} key={p.id}><button className="project-summary" onClick={() => setExpanded(expanded === p.id ? null : p.id)} aria-expanded={expanded === p.id}><span className="project-main"><span className="project-eyebrow">{p.eyebrow}</span><b>{p.title}</b><span>{p.summary}</span></span><span className="project-status">{p.classification}</span><ChevronDown className="project-chevron" size={19}/></button>{expanded === p.id && <div className="project-detail"><div className="project-visual"><img src={`/media/${p.id}.svg`} alt={`${p.title} integration flow illustration`}/><span>CONCEPTUAL ARCHITECTURE · PORTFOLIO POC</span></div><div className="detail-copy"><div><span className="detail-label">SCENARIO</span><p>{p.problem}</p></div><div><span className="detail-label">IMPLEMENTATION</span><ul>{p.approach.map(item => <li key={item}>{item}</li>)}</ul></div><div><span className="detail-label">TEST EVIDENCE & SCOPE</span><p>{p.evidence}</p></div></div><div className="detail-side"><span className="detail-label">SAP CPI BUILDING BLOCKS</span><div className="component-tags">{p.components.map(c => <span key={c}>{c}</span>)}</div><span className="classification">{p.classification}</span></div></div>}</article>)}</div></section>

      <section className="experience-section" id="experience"><div className="section section-wrap"><div className="section-heading split-heading"><div><span className="section-no">PROFESSIONAL EXPERIENCE</span><h2>Learning through<br/><em>real delivery.</em></h2></div><p className="muted-copy heading-note">SAP CPI integration delivery for the AstraZeneca project at Accenture, with development experience across 5–6 interfaces and work spanning 11 interfaces.</p></div><div className="timeline"><article className="timeline-item"><div className="timeline-date">September 2024 — Present</div><div className="timeline-content"><span className="timeline-index">ACCENTURE · SAP INTEGRATION</span><h3>Application Development Associate</h3><div className="company">Accenture <span>·</span> SAP CPI / Integration Developer <span>·</span> AstraZeneca project</div><p>2.5 years of overall IT experience, including 2+ years at Accenture. Working in the SAP Cloud Integration domain on enterprise integration scenarios across supply chain, warehouse operations, master data, quality management, invoice processing and customs integration.</p><div className="delivery-stats"><div><strong>11</strong><span>SAP CPI interfaces worked on</span></div><div><strong>5–6</strong><span>Interfaces with development experience</span></div><div><strong>2</strong><span>Independently developed project interfaces</span></div><div><strong>3</strong><span>Independently developed portfolio POCs</span></div></div><ul>{experienceBullets.map(item => <li key={item}>{item}</li>)}</ul><p className="confidential-note">Client and implementation references are presented only to the extent appropriate for a public portfolio. Confidential interface details are not published.</p></div></article></div></div></section>

      <section className="section section-wrap ai-section" id="ai-assistant"><div className="section-heading split-heading"><div><span className="section-no">AI-ASSISTED DEVELOPMENT</span><h2>A development companion<br/><em>for SAP CPI work.</em></h2></div><p className="muted-copy heading-note">A personal technical initiative that I use in my day-to-day development workflow to support analysis, design discussions, implementation and learning.</p></div><div className="ai-intro"><div className="ai-mark"><Bot size={34}/><Sparkles size={18}/></div><div><div className="ai-status"><i/> PERSONAL INITIATIVE · USED IN DAILY DEVELOPMENT</div><h3>SAP CPI Developer Assistant</h3><p>Designed around practical SAP Cloud Integration work: turning requirements into structured context, exploring integration approaches, supporting build activities and organizing troubleshooting. It is an AI-assisted companion; technical decisions, code and configuration are reviewed by the developer.</p></div></div><div className="ai-capability-grid">{aiCapabilities.map((item) => <article className="glass-tile" key={item.title} tabIndex={0}><span>{item.title}</span><p>{item.text}</p></article>)}</div><div className="ai-guardrail"><ShieldCheck size={18}/><p><b>Human-led development:</b> assistant suggestions are checked against requirements, SAP documentation, project standards and actual runtime behaviour before use. It does not replace developer validation or project security controls.</p></div></section>


      <section className="section section-wrap certifications-section" id="certifications">
        <div className="section-heading split-heading">
          <div><span className="section-no">SAP CERTIFICATIONS</span><h2>Validated knowledge.<br/><em>Continuous learning.</em></h2></div>
          <p className="muted-copy heading-note">SAP credentials completed in December 2026. Each credential links to its public Credly badge.</p>
        </div>
        <div className="certification-grid">
          <a className="certification-card" href="https://www.credly.com/badges/9ff1660b-a02f-44eb-a5b5-a5ef0ad07992" target="_blank" rel="noreferrer">
            <span className="certification-kicker">SAP CERTIFIED · INTEGRATION</span>
            <h3>SAP Certified – Integration Developer</h3>
            <p>Validates the core knowledge and technical skills required for the SAP Integration Developer profile.</p>
            <div><span>Issued 26 Dec 2026</span><b>View Credly badge <ArrowUpRight size={15}/></b></div>
          </a>
          <a className="certification-card" href="https://www.credly.com/badges/6c06660c-d303-4f19-b770-e65eb80e5872" target="_blank" rel="noreferrer">
            <span className="certification-kicker">SAP CERTIFIED · GENERATIVE AI</span>
            <h3>SAP Certified – SAP Generative AI Developer</h3>
            <p>Recognizes knowledge of SAP Business AI, SAP BTP application extensions, SAP AI Core, AI Launchpad and generative AI hub capabilities.</p>
            <div><span>Issued 23 Dec 2026</span><b>View Credly badge <ArrowUpRight size={15}/></b></div>
          </a>
        </div>
      </section>
\n      <section className="education section-wrap" id="education"><div className="education-label"><span className="section-no">EDUCATION & DEVELOPMENT</span><h2>Foundations.</h2></div><div className="education-detail"><span>2020 — 2024</span><h3>Bachelor of Engineering</h3><p>Electronics and Communication Engineering</p><b>Saveetha Engineering College</b><small>CGPA: 9.0 / 10</small></div><div className="education-extra"><span>PROFESSIONAL DEVELOPMENT</span><p>SAP Joule Studio Developer certification — in progress</p><p>SAP BTP Integration Suite internal proficiency assessment — Level 3</p><p>SAP CPI / SAP BTP project onboarding and technical knowledge transfer</p><p>Two-day AI for Integration workshop: IFS / ITS documentation support, applicable IMS generation scenarios and ITS scoring</p><small>Completed SAP certifications are listed above.</small></div></section>

      <section className="section section-wrap recruiter-section"><div className="section-heading"><span className="section-no">PROFESSIONAL PROFILES</span><h2>Find me <em>elsewhere.</em></h2><p className="muted-copy">Connect through my professional profiles and technical work.</p></div><div className="profile-link-grid"><a href="https://www.linkedin.com/in/surya-durgesh/" target="_blank" rel="noreferrer"><span>LinkedIn</span><small>Professional profile</small><ArrowUpRight size={17}/></a><a href="https://github.com/suryadurgesh" target="_blank" rel="noreferrer"><span>GitHub</span><small>Code & project repositories</small><ArrowUpRight size={17}/></a><a href="https://integrationjournal.hashnode.dev/" target="_blank" rel="noreferrer"><span>Hashnode</span><small>Integration Journal · Technical Writing</small><ArrowUpRight size={17}/></a><a href="/Surya-Durgesh-Resume.pdf" target="_blank" rel="noreferrer"><span>Resume PDF</span><small>Download current resume</small><ExternalLink size={17}/></a></div></section>

      <section className="contact-section" id="contact"><div className="section section-wrap contact-inner"><span className="section-no">CONTACT</span><h2>Have an integration<br/>challenge in <em>mind?</em></h2><p>I'm interested in connecting with integration teams, technical recruiters and people building reliable enterprise systems.</p><div className="contact-actions"><a className="button primary" href={`mailto:${email}`}><Mail size={16}/> Email me <ArrowUpRight size={15}/></a><button className="button secondary" onClick={copyEmail}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "Email copied" : "Copy email"}</button><a className="button secondary" href="/Surya-Durgesh-Resume.pdf" download><FileDown size={16}/> Resume PDF</a></div><div className="social-row"><a href="https://www.linkedin.com/in/surya-durgesh/" target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={13}/></a><a href="https://github.com/suryadurgesh" target="_blank" rel="noreferrer">GitHub <ExternalLink size={13}/></a><a href="https://integrationjournal.hashnode.dev/" target="_blank" rel="noreferrer">Hashnode <ExternalLink size={13}/></a><a href="tel:+916302772060">Mobile </a><a href={`mailto:${email}`}>{email} <ArrowUpRight size={13}/></a></div></div></section>
    </main>
    <footer className="footer section-wrap"><a href="#home" className="footer-brand"><img className="brand-photo footer-photo" src="/surya-profile.webp" alt="Surya Durgesh"/><span>Surya Durgesh<small>SAP Integration Developer</small></span></a><span>© {new Date().getFullYear()} SURYA DURGESH</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}

export default App;
