"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check, Code2, Layers3,
  Menu, MonitorSmartphone, MousePointer2, Sparkles, X, Zap
} from "lucide-react";

const projects = [
  { name: "Velora Salon", type: "Salon & beauty", year: "2026", number: "01", url: "https://velora-salon-demo.onrender.com", tone: "peach", description: "A polished digital home for a modern beauty studio." },
  { name: "Clinic Web", type: "Healthcare", year: "2026", number: "02", url: "https://clinic-web-portfolio.onrender.com", tone: "mint", description: "A calm, confidence-building experience for patients." },
  { name: "Travel Escape", type: "Travel & tourism", year: "2026", number: "03", url: "https://travel-website-zjc1.onrender.com", tone: "blue", description: "An image-led journey that makes planning feel exciting." },
  { name: "LuxeNest Interiors", type: "Interior design", year: "2026", number: "04", url: "https://github.com/acchajii/Luxenext-interiors-demo", tone: "sand", description: "Quiet luxury, considered spaces and editorial storytelling." },
  { name: "ElectroHub", type: "Electronics retail", year: "2026", number: "05", url: "#contact", tone: "lavender", description: "A product-first shopping experience for modern tech." },
  { name: "RetailFlow", type: "Retail & commerce", year: "2026", number: "06", url: "#contact", tone: "rose", description: "A clean storefront concept designed to make browsing easy." }
];

const services = [
  { no: "01", title: "Web design", text: "Distinctive, thoughtful interfaces that make your brand feel clear, confident and memorable.", icon: MonitorSmartphone, tags: ["Strategy", "UI / UX", "Responsive"] },
  { no: "02", title: "Web development", text: "Fast, accessible websites built with modern technology and a focus on the details that matter.", icon: Code2, tags: ["Next.js", "Performance", "SEO"] },
  { no: "03", title: "E-commerce", text: "Product experiences that make it simple for customers to discover, choose and buy.", icon: Layers3, tags: ["Storefronts", "Product pages", "Checkout"] },
  { no: "04", title: "Care & growth", text: "Ongoing improvements, practical support and a digital partner as your business evolves.", icon: Zap, tags: ["Updates", "Optimisation", "Support"] }
];

const plans = [
  { name: "Starter", price: "₹14,999", note: "For a clear and credible online presence", items: ["Up to 5 pages", "Responsive design", "Contact form", "Basic on-page SEO", "Launch support"] },
  { name: "Business", price: "₹24,999", note: "For brands ready to grow with confidence", featured: true, items: ["Up to 8 pages", "Custom visual direction", "Enquiry / WhatsApp flow", "Motion & interactions", "SEO foundations", "Priority launch support"] },
  { name: "Custom", price: "Let's talk", note: "For stores, platforms and unique ideas", items: ["Tailored scope", "Advanced functionality", "Custom integrations", "Scalable architecture", "Ongoing collaboration"] }
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [form, setForm] = useState({ name: "", email: "", service: "Website design & development", budget: "", message: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const filters = ["All", "Business", "Creative", "Commerce"];
  const filteredProjects = projects.filter((p) => activeFilter === "All" ||
    (activeFilter === "Business" && ["Healthcare", "Salon & beauty", "Travel & tourism"].includes(p.type)) ||
    (activeFilter === "Creative" && ["Interior design"].includes(p.type)) ||
    (activeFilter === "Commerce" && ["Electronics retail", "Retail & commerce"].includes(p.type)));

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const update = (key: keyof typeof form, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  async function submitForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true); setStatus("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send your message right now.");
      setStatus("Thanks! Your enquiry has been sent. We'll be in touch soon.");
      setForm({ name: "", email: "", service: "Website design & development", budget: "", message: "" });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong. Please email us directly.");
    } finally { setSending(false); }
  }

  return (
    <main>
      <div className="announcement"><span><span className="status-dot" /> Independent creative web studio</span><span>Available for select projects — 2026</span></div>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><Asterisk size={25} strokeWidth={2.5} /></span><span>pixelcraft<span className="brand-light">.</span><small>WEB STUDIO</small></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["About", "#about"], ["Services", "#services"], ["Work", "#work"], ["Pricing", "#pricing"]].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> DESIGN-LED DIGITAL STUDIO <span className="eyebrow-star">✳</span></div>
          <h1>Good ideas<br />deserve a <span className="serif-word">great</span><br /><span className="outline-word">website.</span></h1>
          <p className="hero-description">We turn ambitious ideas into thoughtful digital experiences. Strategy, design and development — brought together to help your business move forward.</p>
          <div className="hero-actions"><a className="button button-dark" href="#contact">Start a project <ArrowUpRight size={17} /></a><a className="text-link" href="#work">Explore our work <ArrowDown size={15} /></a></div>
          <div className="hero-footnote"><span>BASED IN INDIA · WORKING EVERYWHERE</span><span>EST. 2026</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract creative studio artwork">
          <div className="art-grid" />
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-sun"><span>p.</span></div>
          <div className="art-card art-card-top"><span>PIXELCRAFT / 001</span><Sparkles size={17} /></div>
          <div className="art-card art-card-bottom"><span>IDEAS INTO<br />EXPERIENCES.</span><ArrowUpRight size={22} /></div>
          <div className="art-caption">DESIGN WITH<br />INTENTION <span>✳</span></div>
          <div className="art-side-label">CREATIVE DEVELOPMENT — 2026</div>
        </div>
        <a href="#about" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro section-wrap section-pad" id="about">
        <Reveal><div className="section-kicker">01 / A LITTLE ABOUT US</div></Reveal>
        <div className="intro-grid">
          <Reveal><h2>Small studio.<br /><span className="serif-word">Big-picture</span><br />thinking.</h2></Reveal>
          <Reveal><div className="intro-content"><p className="large-copy">PixelCraft is an independent web studio partnering with people and businesses to make the internet a more considered place.</p><p>From a first idea to a fully realised digital platform, we bring clarity to the process and care to every detail. We believe a good website should look beautiful, work effortlessly and make a real difference.</p><a className="underlined-link" href="#contact">A little more about working together <ArrowUpRight size={16} /></a></div></Reveal>
        </div>
        <div className="stats-row"><div><strong>01</strong><span>Thoughtful by design</span></div><div><strong>06</strong><span>Demo experiences</span></div><div><strong>100%</strong><span>Made for your goals</span></div></div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="section-wrap">
          <Reveal><div className="section-heading"><div><div className="section-kicker">02 / WHAT WE DO</div><h2>Made to make<br /><span className="serif-word">an impact.</span></h2></div><p>From the first sketch to the final click, we build digital experiences that connect good businesses with the people they want to reach.</p></div></Reveal>
          <div className="service-list">{services.map((service) => <Reveal key={service.no}><article className="service-item"><span className="service-no">{service.no}</span><div className="service-icon"><service.icon size={22} strokeWidth={1.5} /></div><div className="service-main"><h3>{service.title}</h3><p>{service.text}</p><div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="service-arrow" size={23} /></article></Reveal>)}</div>
        </div>
      </section>

      <section className="work-section section-wrap section-pad" id="work">
        <Reveal><div className="section-heading work-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Ideas, made <span className="serif-word">real.</span></h2></div><p>A selection of concepts and live demos exploring how thoughtful design can work across different industries.</p></div></Reveal>
        <div className="filter-row">{filters.map((filter) => <button key={filter} onClick={() => setActiveFilter(filter)} className={activeFilter === filter ? "filter active" : "filter"}>{filter}</button>)}</div>
        <div className="project-grid">{filteredProjects.map((project) => <Reveal key={project.number}><a className="project-card" href={project.url} target={project.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><div className={`project-art ${project.tone}`}><span className="project-index">{project.number} / 06</span><div className="project-shape"><span>{project.name.split(" ")[0]}</span><i /></div><span className="project-open"><ArrowUpRight size={20} /></span><span className="project-art-caption">PIXELCRAFT SELECTS</span></div><div className="project-meta"><div><h3>{project.name}</h3><p>{project.type} · {project.description}</p></div><span>{project.year}</span></div></a></Reveal>)}</div>
        <p className="work-note"><span className="status-dot" /> Demo links open in a new tab where available. Some concepts are being prepared for launch.</p>
      </section>

      <section className="process-section section-pad">
        <div className="section-wrap process-grid">
          <Reveal><div className="section-kicker">04 / HOW WE WORK</div><h2>Clear process.<br /><span className="serif-word">Good things.</span></h2><p className="process-intro">No mystery, no unnecessary complexity. Just a collaborative process that keeps the important things in focus.</p></Reveal>
          <div className="process-steps">{[["01","Discover","We get to know your business, audience and goals."],["02","Define","We shape the structure, direction and project priorities."],["03","Design & build","We bring the experience to life, then refine every detail."],["04","Launch & grow","We launch with care and help you take the next step."]].map(([no,title,desc]) => <Reveal key={no}><div className="process-step"><span>{no}</span><div><h3>{title}</h3><p>{desc}</p></div><Check size={17} /></div></Reveal>)}</div>
        </div>
      </section>

      <section className="pricing-section section-wrap section-pad" id="pricing">
        <Reveal><div className="section-heading"><div><div className="section-kicker">05 / SIMPLE STARTING POINTS</div><h2>Good work.<br /><span className="serif-word">Clear value.</span></h2></div><p>Every project is different. These starting points help you understand what is possible — final pricing is confirmed after a conversation.</p></div></Reveal>
        <div className="pricing-grid">{plans.map((plan) => <Reveal key={plan.name}><article className={plan.featured ? "price-card featured" : "price-card"}>{plan.featured && <span className="popular-label">MOST POPULAR</span>}<span className="plan-name">{plan.name}</span><h3>{plan.price}</h3><p className="plan-note">{plan.note}</p><div className="plan-divider" /> <ul>{plan.items.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul><a className={plan.featured ? "button button-dark full" : "button button-outline full"} href={`#contact`}>Discuss this plan <ArrowUpRight size={16} /></a></article></Reveal>)}</div>
        <p className="pricing-footnote">Prices are indicative starting prices in INR and may change depending on project scope, content and integrations.</p>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="section-wrap contact-grid">
          <Reveal><div className="section-kicker">06 / YOUR TURN</div><h2>Have a good<br /><span className="serif-word">one in mind?</span></h2><p className="contact-lead">Tell us what you are thinking. A new website, a fresh direction or an idea you are ready to bring to life — we would love to hear about it.</p><div className="contact-direct"><span>OR REACH US DIRECTLY</span><a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL || "hello@pixelcraftweb.studio"}`}>{process.env.NEXT_PUBLIC_EMAIL || "hello@pixelcraftweb.studio"} <ArrowUpRight size={15} /></a><a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210"}`} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={15} /></a></div></Reveal>
          <Reveal><form className="contact-form" onSubmit={submitForm}><div className="form-heading"><span>LET'S MAKE SOMETHING GOOD.</span><Asterisk size={24} /></div><label>Your name<input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="What should we call you?" /></label><label>Email address<input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" /></label><div className="form-row"><label>What do you need?<select value={form.service} onChange={(e) => update("service", e.target.value)}><option>Website design & development</option><option>E-commerce website</option><option>Portfolio website</option><option>Web application</option><option>Website refresh</option><option>Something else</option></select></label><label>Approx. budget<select value={form.budget} onChange={(e) => update("budget", e.target.value)}><option value="">Select budget</option><option>Under ₹15,000</option><option>₹15,000 – ₹30,000</option><option>₹30,000 – ₹60,000</option><option>₹60,000+</option><option>Not sure yet</option></select></label></div><label>Tell us a little about it<textarea required rows={4} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="A few details about your project..." /></label><button className="button button-dark submit-button" disabled={sending}>{sending ? "Sending..." : "Send your enquiry"} <ArrowUpRight size={17} /></button>{status && <p className="form-status" role="status">{status}</p>}<p className="form-privacy">Your details are only used to respond to your enquiry.</p></form></Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="section-wrap"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Asterisk size={25} /></span><span>pixelcraft<span className="brand-light">.</span><small>WEB STUDIO</small></span></a><p>Thoughtful websites.<br /><span className="serif-word">Meaningful experiences.</span></p><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={15} /></a></div><div className="footer-bottom"><span>© 2026 PIXELCRAFT WEB STUDIO</span><span>DESIGNED WITH INTENTION · BUILT WITH CARE</span><div><a href="#services">SERVICES</a><a href="#work">WORK</a><a href="#contact">CONTACT</a></div></div></div>
      </footer>
    </main>
  );
}
