// Catches common editing mistakes in src/content.js before the site is built.
import {existsSync} from "node:fs";
import {site,contact,institutions,recognition,impact,education,projects,gallery} from "../src/content.js";

const errors=[];
const need=(item,keys,where)=>keys.forEach(k=>{if(!item[k]) errors.push(`${where}: "${k}" is missing`)});
const image=(src,where)=>{if(src?.startsWith("/")&&!existsSync("public"+src)) errors.push(`${where}: image not found: public${src}`)};
const url=(value,where)=>{if(value&&!/^https?:\/\/\S+$/.test(value)) errors.push(`${where}: link must start with https:// (got "${value}")`)};

need(site,["name","roles","url","portrait","aboutPhoto"],"site");
image(site.portrait,"site.portrait");
image(site.aboutPhoto,"site.aboutPhoto");
image(site.shareImage,"site.shareImage");
institutions.forEach((x,i)=>{const w=`institutions #${i+1} (${x.name??"?"})`;need(x,["name","type","position","desc","logo","tags"],w);image(x.logo,w);url(x.url,w)});
recognition.forEach((x,i)=>need(x,["year","title","org","desc"],`recognition #${i+1}`));
impact.forEach((x,i)=>need(x,["value","label"],`impact #${i+1}`));
education.forEach((x,i)=>need(x,["degree"],`education #${i+1}`));
projects.forEach((x,i)=>{const w=`projects #${i+1} (${x.name??"?"})`;need(x,["name","type","desc","status","tags"],w);url(x.url,w)});
gallery.forEach((x,i)=>{const w=`gallery #${i+1}`;need(x,["src","label","cat"],w);image(x.src,w)});
contact.links.forEach((x,i)=>{const w=`contact.links #${i+1}`;need(x,["label","url"],w);url(x.url,w);image(x.icon,w)});

if(errors.length){console.error("src/content.js has problems:\n - "+errors.join("\n - "));process.exit(1)}
console.log(`content.js OK: ${institutions.length} institutions, ${projects.length} projects, ${gallery.length} photos`);
