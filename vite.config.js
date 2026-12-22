import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {site,contact,institutions,expertise} from "./src/content.js";

const escapeHtml=s=>s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");

// Structured data that tells search engines who this site is about.
const person={
 "@context":"https://schema.org","@type":"Person",
 name:site.name,jobTitle:site.jobTitle,description:site.metaDescription,
 url:site.url+"/",image:site.url+site.portrait,
 address:{"@type":"PostalAddress",addressCountry:"BD"},
 knowsAbout:expertise.map(([title])=>title),
 worksFor:institutions.map(o=>({"@type":"Organization",name:o.name,url:o.url})),
 sameAs:contact.links.filter(l=>l.personal).map(l=>l.url)
};

// Fills the {{key}} placeholders in index.html from `site` in src/content.js.
const contentMeta={
 name:"content-meta",
 transformIndexHtml:html=>({
  html:html.replace(/\{\{(\w+)\}\}/g,(_,key)=>{
   if(typeof site[key]!=="string") throw new Error(`index.html uses {{${key}}} but src/content.js has no site.${key}`);
   return escapeHtml(site[key]);
  }),
  tags:[{tag:"script",attrs:{type:"application/ld+json"},children:JSON.stringify(person).replace(/</g,"\\u003c"),injectTo:"head"}]
 })
};

export default defineConfig({plugins:[react(),contentMeta]});
