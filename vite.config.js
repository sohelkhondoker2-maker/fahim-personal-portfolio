import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {site} from "./src/content.js";

const escapeHtml=s=>s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");

// Fills the {{key}} placeholders in index.html from `site` in src/content.js.
const contentMeta={
 name:"content-meta",
 transformIndexHtml:html=>html.replace(/\{\{(\w+)\}\}/g,(_,key)=>{
  if(typeof site[key]!=="string") throw new Error(`index.html uses {{${key}}} but src/content.js has no site.${key}`);
  return escapeHtml(site[key]);
 })
};

export default defineConfig({plugins:[react(),contentMeta]});
