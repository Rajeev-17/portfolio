"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Copy, Github, Globe2, Layers3, Linkedin, Mail, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/sections/section-heading";
import Hero from "@/components/sections/hero";
import { ProjectArtwork } from "@/components/sections/project-artwork";

const navItems = ["About", "Projects", "Skills", "Journey", "Contact"] as const;
const themeChangeEvent = "portfolio-theme-change";
function subscribeTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}
function getThemeSnapshot() {
  return window.localStorage.getItem("portfolio-theme") !== "light";
}
function getThemeServerSnapshot() {
  return true;
}
const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(10, "Add a little more detail (at least 10 characters)."),
});
type ContactValues = z.infer<typeof contactSchema>;

function useActiveSection() {
  const [active, setActive] = useState("About");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id[0].toUpperCase() + visible.target.id.slice(1));
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.45, 0.7] });
    navItems.forEach((item) => {
      const section = document.getElementById(item.toLowerCase());
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function PortfolioSite() {
  const activeSection = useActiveSection();
  const reduceMotion = useReducedMotion();
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const reveal = useMemo(() => ({
    // Keep server-rendered content visible; motion should enhance the page, not hide it
    // when a browser captures the page before IntersectionObserver starts.
    hidden: { opacity: 1, y: reduceMotion ? 0 : 22 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] } },
  }), [reduceMotion]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  function toggleTheme() {
    window.localStorage.setItem("portfolio-theme", dark ? "light" : "dark");
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  }

  async function submitContact(values: ContactValues) {
    setFormStatus("");
    if (portfolio.formspreeEndpoint) {
      try {
        const response = await fetch(portfolio.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error("The form service returned an error.");
        setFormStatus("Thanks — your note has been sent.");
        reset();
      } catch {
        setFormStatus("The form could not be sent just now. Please email me directly.");
      }
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} (${values.email})`);
    window.location.assign(`mailto:${portfolio.email}?subject=${subject}&body=${body}`);
    setFormStatus("Your email app is opening with your message.");
  }

  return (
    <main className={dark ? "site theme-dark" : "site theme-light"}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Rajeev Singh home"><span className="wordmark-mark">r.</span><span>RAJEEV SINGH</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item, i) => <a key={item} className={activeSection === item ? "nav-link is-active" : "nav-link"} href={`#${item.toLowerCase()}`}><span>0{i + 1}</span>{item}</a>)}
        </nav>
        <div className="header-actions">
          <a className="availability"><i/> Open to opportunities</a>
          <button className="icon-button theme-button" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title={`Switch to ${dark ? "light" : "dark"} theme`}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} aria-label="Mobile navigation">
          {navItems.map((item, i) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}><span>0{i + 1}</span>{item}<ArrowUpRight size={16}/></a>)}
        </motion.nav>}
      </AnimatePresence>

      <Hero />

      <section className="intro-strip page-shell" aria-label="Introduction"><span className="intro-marker">A note from me</span><p>{portfolio.introduction}</p><a href="#about" aria-label="Read about me"><ArrowDownRight size={20}/></a></section>

      <section className="section page-shell about-section" id="about">
        <SectionHeading number="01" eyebrow="A LITTLE CONTEXT" title="Curiosity, made useful." note="ABOUT ME"/>
        <div className="about-grid"><motion.div className="about-statement" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }}><p className="large-copy">Good software starts with a <em>good question.</em></p><p className="body-copy">I’m a B.Tech student at Sunder Deep Engineering College and a full-stack developer in the making. I like understanding how the pieces fit together — from a friendly interface to a reliable API and the data it depends on.</p><p className="body-copy">Lately I’ve been building with React and the MERN stack, experimenting with computer vision, and looking for ways generative AI can make everyday tools more useful.</p><a className="text-link" href={`mailto:${portfolio.email}`}>Start a conversation <ArrowUpRight size={15}/></a></motion.div>
          <motion.aside className="about-card" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }}><div className="about-card-top"><span>FIELD NOTES</span><Layers3 size={17}/></div><div className="about-monogram">{portfolio.initials}<span>°</span></div><div className="about-card-bottom"><span>BASED IN INDIA</span><span>ALWAYS LEARNING ↗</span></div></motion.aside>
          <div className="facts-grid"><div className="fact"><span>01 / CURRENTLY</span><strong>B.Tech, 2023–2027</strong><small>Sunder Deep Engineering College</small></div><div className="fact"><span>02 / OUTSIDE THE EDITOR</span><strong>Clubs & hackathons</strong><small>Community, ideas, and building together</small></div><div className="fact"><span>03 / EXPLORING</span><strong>Web3 + Generative AI</strong><small>Learning by making small experiments</small></div></div>
        </div>
      </section>

      <section className="section page-shell projects-section" id="projects">
        <SectionHeading number="02" eyebrow="SELECTED WORK" title="Things I’ve made." note="PROJECTS / 06"/>
        <motion.article className="featured-project" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .12 }}>
          <div className="featured-info"><div className="project-meta"><span>FEATURED PROJECT</span><span>01 — 06</span></div><p className="eyebrow">{portfolio.projects[0].category}</p><h3>{portfolio.projects[0].name}<sup>↗</sup></h3><p className="project-summary">{portfolio.projects[0].summary}</p><ul className="project-details">{portfolio.projects[0].details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="tag-list">{portfolio.projects[0].stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-actions" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>{portfolio.projects[0].liveUrl && <a className="text-link" href={portfolio.projects[0].liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}{portfolio.projects[0].repositoryUrl && <a className="text-link" href={portfolio.projects[0].repositoryUrl} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15}/></a>}</div></div>
          <ProjectArtwork accent={portfolio.projects[0].accent} index={0}/>
        </motion.article>
        <div className="projects-grid">{portfolio.projects.slice(1).map((project, i) => <motion.article className="project-card" key={project.name} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} transition={{ delay: (i % 2) * .07 }}>
          <ProjectArtwork accent={project.accent} index={i + 1}/><div className="project-meta"><span>{project.category}</span><span>0{i + 2}</span></div><h3>{project.name}<span>↗</span></h3><p className="project-summary">{project.summary}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-actions" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>{project.liveUrl && <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}{project.repositoryUrl && <a className="text-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15}/></a>}</div>
        </motion.article>)}</div>
        <div className="projects-footnote"><span>MORE IDEAS ARE TAKING SHAPE</span><a href={portfolio.socials[1].href} target="_blank" rel="noreferrer">Explore my GitHub profile <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="section page-shell skills-section" id="skills">
        <SectionHeading number="03" eyebrow="THE TOOLKIT" title="Comfortable with the details." note="SKILLS / 04 GROUPS"/>
        <div className="skills-layout"><div className="skills-intro"><p className="large-copy">A flexible stack for <em>curious work.</em></p><p className="body-copy">Tools are only the beginning. I enjoy learning what a project needs and choosing a simple, dependable way to make it.</p><span className="skills-stamp"><Globe2 size={18}/> ALWAYS IN PROGRESS</span></div><div className="skill-groups">{portfolio.skills.map((group, i) => <motion.div className="skill-group" key={group.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}><div className="skill-group-title"><span>0{i + 1}</span><h3>{group.title}</h3><ArrowDownRight size={16}/></div><div className="skill-chips">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></motion.div>)}</div></div>
      </section>

      <section className="section page-shell journey-section" id="journey">
        <SectionHeading number="04" eyebrow="MILESTONES & LEARNING" title="A work in progress." note="JOURNEY / 03"/>
        <div className="journey-grid"><div className="timeline">{portfolio.timeline.map((item, i) => <motion.article className="timeline-item" key={item.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}><div className={`timeline-symbol symbol-${item.kind}`}>{item.kind === "education" ? "✳" : item.kind === "achievement" ? "✦" : "↗"}</div><div className="timeline-copy"><div className="timeline-date">{item.date}</div><h3>{item.title}</h3><p className="timeline-org">{item.organization}</p><p className="body-copy">{item.description}</p></div><span className="timeline-count">0{i + 1}</span></motion.article>)}</div>
          <aside className="journey-aside"><div className="aside-top"><span>STILL CURIOUS ABOUT</span><ArrowUpRight size={17}/></div><p>Learning is part of the build.</p><div className="interest-list">{portfolio.interests.map((interest, i) => <span key={interest}><i className={`interest-dot dot-${i % 4}`}/>{interest}<ArrowRight size={13}/></span>)}</div><div className="experience-highlights"><span className="eyebrow">ALONG THE WAY</span>{portfolio.experienceHighlights.map((highlight) => <p key={highlight}>{highlight}</p>)}</div><div className="aside-bottom"><span>LAST UPDATED</span><span>2026 / 11</span></div></aside>
        </div>
      </section>

      <section className="section page-shell contact-section" id="contact">
        <SectionHeading number="05" eyebrow="SAY HELLO" title="Let’s make something matter." note="CONTACT"/>
        <div className="contact-grid"><div className="contact-copy"><p className="large-copy">Have an idea, an opportunity, or just want to <em>talk shop?</em></p><p className="body-copy">I’m open to internships, collaborative projects, and interesting conversations. Send a note and I’ll get back to you.</p><button className="email-copy" onClick={copyEmail}><span><Mail size={17}/>{portfolio.email}</span><span>{copied ? <><Check size={15}/> Copied</> : <><Copy size={15}/> Copy</>}</span></button><a className="phone-link" href={`tel:+91${portfolio.phone}`}><Phone size={15}/><span>+91 {portfolio.phone}</span><ArrowUpRight size={13}/></a><div className="social-links">{portfolio.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label === "GitHub" ? <Github size={16}/> : <Linkedin size={16}/>}<span>{social.handle}</span><ArrowUpRight size={14}/></a>)}</div></div>
          <form className="contact-form" onSubmit={handleSubmit(submitContact)} noValidate><div className="form-heading"><span>WRITE A NOTE</span><span><i/> TYPICALLY REPLIES IN 1–2 DAYS</span></div><label htmlFor="name">Your name</label><input id="name" autoComplete="name" placeholder="e.g. Aditi Sharma" {...register("name")}/>{errors.name && <span className="field-error">{errors.name.message}</span>}<label htmlFor="email">Email address</label><input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email")}/>{errors.email && <span className="field-error">{errors.email.message}</span>}<label htmlFor="message">What’s on your mind?</label><textarea id="message" rows={4} placeholder="A little context goes a long way…" {...register("message")}/>{errors.message && <span className="field-error">{errors.message.message}</span>}<div className="form-submit-row"><button className="button button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send your note"}<ArrowUpRight size={16}/></button><span>{portfolio.formspreeEndpoint ? "Sent securely via Formspree" : "Opens your email app"}</span></div>{formStatus && <p className="form-status" role="status">{formStatus}</p>}</form>
        </div>
      </section>

      <section className="future-note page-shell"><span className="future-icon">✳</span><div><span className="eyebrow">ON THE HORIZON</span><p>Notes, experiments, and things I’m learning — <em>coming soon.</em></p></div><span className="future-label">WRITING / SOON</span></section>
      <footer className="site-footer page-shell"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">r.</span><span>RAJEEV SINGH</span></a><span className="footer-note">DESIGNED WITH CURIOSITY <span>✳</span> BUILT WITH CARE</span><div className="footer-right"><span>© {new Date().getFullYear()} · {portfolio.location}</span><a href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div></footer>
    </main>
  );
}
