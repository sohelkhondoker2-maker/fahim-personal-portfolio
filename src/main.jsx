import React, {useEffect, useRef, useState} from "react";
import {createRoot} from "react-dom/client";
import {ArrowUpRight, Menu, X, Sun, Moon, ExternalLink, Mail, Phone, MapPin, MessageCircle, ArrowDown, Send} from "lucide-react";
import "./styles.css";

import {site,contact,about,institutions,recognition,impact,expertise,projects,technologies,journey,education,gallery} from "./content.js";

// Unconfirmed (draft) entries show in `npm run dev` only, never on the published site.
const shownEducation=education.filter(e=>!e.draft||import.meta.env.DEV);
const no=i=>String(i+1).padStart(2,"0");
const host=url=>new URL(url).hostname.replace(/^www\./,"");
const marquee=["Digital Transformation","Institutional Leadership","Education","Healthcare","Technology & AI"];
const wordmark=[["F","#DAFB71"],["A","#80B0EC"],["H","#2f7cf0"],["I","#FFFFFF"],["M","#DAFB71"]];
const telHref=phone=>"tel:"+phone.replace(/[^+\d]/g,"");
// Splits text into animated letters; --i staggers the entrance.
const letters=(text,from=0)=>[...text].map((ch,i)=><span key={i} style={{"--i":from+i}}>{ch}</span>);
const nav=[["About","about"],["Institutions","leadership"],["Recognition","recognition"],["Expertise","expertise"],["Projects","projects"],["Gallery","gallery"],["Contact","contact"]];
function App(){
 const [dark,setDark]=useState(false),[menu,setMenu]=useState(false),[filter,setFilter]=useState("All"),[lightbox,setLightbox]=useState(null);
 const closeRef=useRef(null);
 useEffect(()=>{
  if(!menu) return;
  const onKey=e=>{if(e.key==="Escape"){setMenu(false);document.querySelector(".mobile-menu")?.focus()}};
  document.addEventListener("keydown",onKey);
  return()=>document.removeEventListener("keydown",onKey);
 },[menu]);
 // The close button is the only control in the lightbox, so Tab stays on it.
 useEffect(()=>{
  if(!lightbox) return;
  const opener=document.activeElement;
  closeRef.current?.focus();
  const onKey=e=>{if(e.key==="Escape")setLightbox(null);if(e.key==="Escape"||e.key==="Tab")e.preventDefault()};
  document.addEventListener("keydown",onKey);
  return()=>{document.removeEventListener("keydown",onKey);opener?.focus?.()};
 },[lightbox]);
 useEffect(()=>{document.documentElement.dataset.theme=dark?"dark":"light"},[dark]);
 const cats=["All",...new Set(gallery.map(p=>p.cat))];
 const shown=filter==="All"?gallery:gallery.filter(p=>p.cat===filter);
 return <div>
  <a className="skip-link" href="#main-content">Skip to content</a>
  <header className="header"><a className="brand" href="#home"><span className="brand-mark">SF</span><span>SOHEL KHONDOKER FAHIM<small>PERSONAL PORTFOLIO</small></span></a>
   <nav id="primary-navigation" aria-label="Primary navigation" className={menu?"nav open":"nav"}>{nav.map(([t,id])=><a key={id} href={"#"+id} onClick={()=>setMenu(false)}>{t}</a>)}</nav>
   <div className="header-actions"><button className="icon-btn" type="button" aria-label="Dark theme" aria-pressed={dark} onClick={()=>setDark(!dark)}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button><a className="nav-cta" href="#contact">Let's Connect <ArrowUpRight size={16}/></a><button className="icon-btn mobile-menu" type="button" aria-label={menu?"Close navigation":"Open navigation"} aria-controls="primary-navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
  </header>
  <main id="main-content" tabIndex={-1}>
   <section className="hero hero-cover" id="home">
    <div className="hero-float" aria-hidden="true"><span className="hf-dot"></span><small>Leadership across</small><b>{no(institutions.length-1)} Institutions</b><em>Education · Healthcare · Technology · Nursery</em></div>
    <div className="hero-grid"><div className="hero-copy">
     <div className="eyebrow"><span></span> LEADERSHIP · TECHNOLOGY · TRANSFORMATION</div>
     <h1>Building what<br/><em>moves us forward.</em></h1>
     <p className="hero-giant" role="img" aria-label="Sohel Khondoker Fahim"><span className="gl" aria-hidden="true"><span className="w">{letters("SOHEL")}</span><span className="w">{letters("KHONDOKER",5)}</span></span><span className="gl2" aria-hidden="true">{letters("FAHIM",14)}</span></p>
     <p className="role">{site.roles}</p><p className="intro">{site.tagline}</p><p className="hero-desc">{site.intro}</p>
     <div className="hero-buttons"><a className="btn primary" href="#projects">Explore My Projects <ArrowUpRight size={17}/></a><a className="btn secondary" href="#about">Explore My Journey <ArrowDown size={16}/></a></div>
    </div></div>
   </section>
   <section className="intro-band"><p>“{site.principle}”</p><span>MY GUIDING PRINCIPLE</span></section>
   <section className="section about-section" id="about"><div className="section-head"><div><div className="eyebrow">01 / ABOUT</div><h2>Driven by purpose.<br/><em>Focused on progress.</em></h2></div><p className="section-lead">A builder of organizations and digital solutions, working at the intersection of entrepreneurship, institutional development and technology.</p></div><div className="about-grid"><div className="about-photo"><img src={site.aboutPhoto} alt="Professional outdoor portrait holding a laptop" loading="lazy"/><span>LEADERSHIP IN ACTION</span></div><div className="about-text"><h3>A practical approach to meaningful change.</h3>{about.map(p=><p key={p}>{p}</p>)}<div className="principles"><div><span>01</span><b>Build with purpose</b></div><div><span>02</span><b>Lead with responsibility</b></div><div><span>03</span><b>Innovate with impact</b></div></div></div></div></section>
   <section className="section leadership-section" id="leadership"><div className="section-head"><div><div className="eyebrow">02 / INSTITUTIONAL PORTFOLIO</div><h2>Institutions.<br/><em>Purpose in action.</em></h2></div><p className="section-lead">Institutional identities connected to leadership, education, healthcare, technology and environmental work.</p></div><div className="org-grid institution-grid">
    {institutions.map(o=><article className="org-card institution-card" key={o.name}><div className="org-top"><img className="institution-logo" src={o.logo} alt={o.name+" logo"} loading="lazy" onError={e=>{e.currentTarget.style.visibility="hidden"}}/><span className="org-type">{o.type}</span></div><h3>{o.name}</h3><p className="position">{o.position}</p><p>{o.desc}</p><div className="tag-row">{o.tags.map(t=><span key={t}>{t}</span>)}</div>{o.url&&<a className="text-link" href={o.url} target="_blank" rel="noreferrer">Visit {host(o.url)} <ArrowUpRight size={16}/></a>}</article>)}
   </div></section>
   <section className="tech-band" id="recognition"><div className="recognition-inner"><div className="recognition-head"><div><div className="eyebrow light">03 / RECOGNITION &amp; IMPACT</div><h2>Work that earns<br/><em>recognition.</em></h2></div><p>Awards, projects and published figures from the institutions in this portfolio.</p></div><div className="recognition-list">{recognition.map(x=><article key={x.title}><span className="recognition-year">{x.year}</span><div><h3>{x.title}</h3><p className="recognition-org">{x.org}</p></div><p>{x.desc}</p></article>)}</div><dl className="impact-grid">{impact.map(x=><div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl></div></section>
   <section className="section expertise-section" id="expertise"><div className="section-head"><div><div className="eyebrow">04 / EXPERTISE</div><h2>Where strategy meets<br/><em>execution.</em></h2></div><p className="section-lead">Areas of professional focus across technology, organizational growth and digital delivery.</p></div><div className="expertise-grid">{expertise.map(([name,desc],i)=><article className="expertise-card" key={name}><span className="expertise-number">{no(i)}</span><h3>{name}</h3><p>{desc}</p><ArrowUpRight className="card-arrow" size={18}/></article>)}</div></section>
   <section className="section projects-section" id="projects"><div className="section-head"><div><div className="eyebrow">05 / SELECTED WORK</div><h2>Digital initiatives.<br/><em>Real-world focus.</em></h2></div><p className="section-lead">A selection of platforms and initiatives connected to institutional technology, education, healthcare and evidence integrity.</p></div><div className="project-list">{projects.map((p,i)=><article className="project-row" key={p.name}><span className="project-no">{no(i)}</span><div className="project-main"><span className="project-type">{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="project-meta"><span className="status">{p.status}</span>{p.url?<a href={p.url} target="_blank" rel="noreferrer" aria-label={"Visit "+p.name}><ArrowUpRight size={20}/></a>:<span className="no-link">Initiative</span>}</div></article>)}</div><p className="project-disclaimer">Project labels describe the current public-facing website or known initiative status; they do not imply sole ownership or that every feature is complete.</p></section>
   <section className="tech-band"><div className="tech-band-inner"><div><div className="eyebrow light">06 / TECHNOLOGY & INNOVATION</div><h2>Technology for<br/><em>institutional transformation.</em></h2><p>Exploring and applying technology to make institutional systems more useful, secure and efficient.</p></div><div className="tech-list">{technologies.map((v,i)=><div key={v}><span>{no(i)}</span>{v}<ArrowUpRight size={15}/></div>)}</div></div></section>
   <section className="section journey-section"><div className="section-head"><div><div className="eyebrow">07 / PROFESSIONAL JOURNEY</div><h2>Always building.<br/><em>Always learning.</em></h2></div><p className="section-lead">A continuing journey shaped by organizational work, technology initiatives and a commitment to practical innovation.</p></div><div className="timeline">{journey.map(([h,d],i)=><div className="timeline-item" key={h}><span className="timeline-dot"></span><span className="timeline-no">{no(i)}</span><div><h3>{h}</h3><p>{d}</p></div></div>)}</div>{shownEducation.length>0&&<div className="education"><h3>Education</h3>{shownEducation.map(e=><div className="education-row" key={e.degree}><b>{e.degree}</b><span>{[e.field,e.institute,e.year].filter(Boolean).join(" · ")}</span></div>)}</div>}</section>
   <section className="section gallery-section" id="gallery"><div className="section-head"><div><div className="eyebrow">08 / PERSONAL GALLERY</div><h2>Work, reflection<br/><em>and perspective.</em></h2></div><p className="section-lead">A small collection of professional portraits and personal moments of reading and reflection.</p></div><div className="gallery-filters" role="group" aria-label="Filter gallery images">{cats.map(c=><button type="button" aria-pressed={filter===c} className={filter===c?"active":""} onClick={()=>setFilter(c)} key={c}>{c}</button>)}</div><div className="gallery-grid">{shown.map((p,i)=><button type="button" className={"gallery-item g"+i} key={p.src} aria-label={"View image: "+p.label} onClick={()=>setLightbox(p)}><img src={p.src} alt={p.label} loading="lazy"/><span>{p.label}<ArrowUpRight size={15}/></span></button>)}</div></section>
   <section className="vision-section"><div className="vision-inner"><div className="eyebrow light">A LEADERSHIP PHILOSOPHY</div><h2>Building a better tomorrow<br/>through <em>innovation.</em></h2><blockquote>“{site.vision}”</blockquote><span className="vision-signature">{site.name.toUpperCase()}</span></div></section>
   <section className="section contact-section" id="contact"><div className="section-head"><div><div className="eyebrow">09 / CONTACT</div><h2>Let's create<br/><em>something meaningful.</em></h2></div><p className="section-lead">For professional conversations, institutional collaboration and technology initiatives, send a message using the form.</p></div><div className="contact-grid"><div className="contact-aside"><h3>Open to purposeful conversations.</h3><p>Share a little about your organization, project or idea. I’ll review your message and follow up through the contact details you provide.</p><div className="contact-location"><MapPin size={18}/><span>{contact.location}</span></div><div className="contact-social">{contact.email&&<a href={"mailto:"+contact.email}><Mail size={17}/> {contact.email}</a>}{contact.phones.map(p=><a key={p} href={telHref(p)}><Phone size={17}/> {p}</a>)}{contact.whatsapp&&<a href={"https://wa.me/"+contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a>}{contact.links.map(l=><a key={l.url} href={l.url} target="_blank" rel="noreferrer"><ExternalLink size={17}/> {l.label}</a>)}</div></div>
    <form className="contact-form" name="portfolio-contact" method="POST" action="/thank-you" data-netlify="true" netlify-honeypot="bot-field"><input type="hidden" name="form-name" value="portfolio-contact"/><p className="hidden"><label>Do not fill this out: <input name="bot-field"/></label></p><div className="form-row"><label>Full name<input name="name" required placeholder="Your name"/></label><label>Email address<input type="email" name="email" required placeholder="you@example.com"/></label></div><label>Subject<input name="subject" required placeholder="How can we work together?"/></label><label>Message<textarea name="message" rows="5" required placeholder="Tell me about your inquiry..."/></label><button className="btn primary submit" type="submit">Send message <Send size={16}/></button></form>
   </div></section>
  </main>
  <footer className="site-footer" id="footer">
   <div className="marquee" aria-hidden="true"><div className="marquee-track">{[...marquee,...marquee].map((t,i)=><React.Fragment key={i}><span>{t}</span><b>✦</b></React.Fragment>)}</div></div>
   <div className="f-main">
    <div><p className="f-kicker">Let’s build something meaningful</p><a className="f-mail" href="#contact">Start a conversation <ArrowUpRight size={30}/></a></div>
    <nav className="f-nav" aria-label="Footer navigation">{nav.map(([t,id])=><a key={id} href={"#"+id}>{t}</a>)}</nav>
    <div className="f-social">{contact.email&&<a href={"mailto:"+contact.email} aria-label="Email"><img src="/images/social/gmail.webp" alt="" width="30" height="30"/></a>}{contact.whatsapp&&<a href={"https://wa.me/"+contact.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><img src="/images/social/whatsapp.webp" alt="" width="30" height="30"/></a>}{contact.links.filter(l=>l.icon).map(l=><a key={l.url} href={l.url} target="_blank" rel="noreferrer" aria-label={l.label}><img src={l.icon} alt="" width="30" height="30"/></a>)}</div>
   </div>
   <div className="f-wordmark" role="img" aria-label="FAHIM">{wordmark.map(([ch,color],i)=><span key={i} style={{"--i":i,color}}>{ch}</span>)}</div>
   <div className="f-bottom"><span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span><a href="#home">BACK TO TOP ↑</a></div>
  </footer>
  {lightbox&&<div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.label+" image viewer"} onClick={e=>e.target===e.currentTarget&&setLightbox(null)}><button ref={closeRef} className="lightbox-close" type="button" aria-label="Close image viewer" onClick={()=>setLightbox(null)}><X/></button><img src={lightbox.src} alt={lightbox.label}/><span>{lightbox.label}</span></div>}
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
