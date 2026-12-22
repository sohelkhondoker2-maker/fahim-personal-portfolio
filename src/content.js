// ============================================================================
//  পোর্টফোলিওর সব তথ্য এই একটি ফাইলে। সাইট আপডেট করতে শুধু এই ফাইলটি বদলান।
//  (All portfolio content lives here. Edit this file to update the site.)
//
//  নিয়ম:
//   • শুধু "উদ্ধৃতি চিহ্নের" ভেতরের লেখা বদলান; কমা ও বন্ধনী ঠিক রাখুন।
//   • নতুন আইটেম যোগ করতে একটি { ... } ব্লক কপি করে নিচে বসান, শেষে কমা দিন।
//   • ছবি public/images/ ফোল্ডারে আপলোড করে "/images/ফাইলের-নাম.webp" লিখুন।
//   • ক্রমিক নম্বর (01, 02 ...) নিজে থেকেই বসে।
// ============================================================================

// ---- পরিচিতি (Profile) ----
export const site = {
 name:"MD Sohel Khondoker Fahim",
 roles:"CEO — NUSAIFA IT · Founder — Medicare Group · MD — MNMC",
 jobTitle:"CEO of NUSAIFA IT; Founder of Medicare Group; Managing Director of Medicare Nursing & Medical College",
 tagline:"Building Organizations. Empowering People. Transforming Through Technology.",
 intro:"A technology-driven entrepreneur focused on institutional development, digital innovation, education, healthcare and sustainable organizational growth.",
 principle:"I believe technology is most powerful when it helps people, strengthens institutions and creates meaningful opportunities.",
 vision:"My vision is to build meaningful organizations and digital solutions that create opportunities, empower people and contribute to sustainable development. I believe technology, education, healthcare and institutional innovation can work together to create lasting positive impact.",
 portrait:"/images/portrait-1.webp",
 aboutPhoto:"/images/portrait-5.webp",

 // গুগল ও ফেসবুক শেয়ারে যা দেখাবে (Search and social sharing)
 url:"https://fahim.nusaifait.edu.bd",
 pageTitle:"MD Sohel Khondoker Fahim | Institutional Leadership & Technology",
 metaDescription:"The professional portfolio of MD Sohel Khondoker Fahim — CEO of NUSAIFA IT, Founder of Medicare Group and Managing Director of MNMC focused on institutional development and digital transformation."
};

// ---- যোগাযোগ (Contact) ----
// খালি "" রাখলে সাইটে দেখাবে না। এখানে যা লিখবেন তা সবাই দেখতে পাবে।
export const contact = {
 location:"Bangladesh",
 email:"",
 phone:"",
 links:[
  {label:"NUSAIFA IT",url:"https://nusaifait.edu.bd/"},
  {label:"Medicare Group",url:"https://medicare.edu.bd/"},
  // উদাহরণ: {label:"LinkedIn",url:"https://www.linkedin.com/in/..."},,
 ]
};

// ---- আমার সম্পর্কে (About): প্রতিটি লাইন একটি অনুচ্ছেদ ----
export const about = [
 "My work brings together entrepreneurship, organizational leadership and technology-driven development. I am interested in how well-designed systems can help institutions operate more effectively, make services more accessible and create opportunities for people.",
 "Across education, healthcare, skills development and IT, I focus on building useful digital platforms, strengthening organizational capabilities and turning long-term ideas into structured initiatives.",
 "I value clear strategy, responsible innovation, continuous learning and solutions that address real operational needs.",
];

// ---- প্রতিষ্ঠানসমূহ (Institutions) ----
export const institutions = [
 {
  name:"Medicare Group",
  type:"GROUP LEADERSHIP",
  position:"Founder",
  desc:"An institutional group working across education and training, healthcare services, skills development, information technology and environmental initiatives.",
  logo:"/images/logo-medicare-group.webp",
  url:"https://medicare.edu.bd/",
  tags:["Education","Healthcare","Skills & TVET","Technology","Environment"]
 },
 {
  name:"Medicare Nursing & Medical College (MNMC)",
  type:"HEALTH EDUCATION",
  position:"Managing Director (MD)",
  desc:"A nursing education and skills-development institution in Kurigram, established in 2022, offering BSc in Nursing, Diploma in Nursing Science & Midwifery, and skills-development training.",
  logo:"https://mnmc.edu.bd/nursing-logo.png",
  url:"https://mnmc.edu.bd/",
  tags:["Nursing","Midwifery","Health Education"]
 },
 {
  name:"Sohel Nursery",
  type:"NURSERY & ENVIRONMENT",
  position:"Institutional portfolio",
  desc:"A nursery and tree-plantation identity represented by its original emblem, including the “Since 1994” mark.",
  logo:"/images/logo-sohel-nursery.webp",
  url:"https://sohelnursery.com/",
  tags:["Nursery","Tree Plantation","Environment"]
 },
 {
  name:"NUSAIFA IT",
  type:"TECHNOLOGY & DIGITAL SYSTEMS",
  position:"Chief Executive Officer (CEO)",
  desc:"An independently operated technology concern focused on digital infrastructure, training and education systems, custom software and institutional digital transformation.",
  logo:"/images/logo-nusaifa-it.webp",
  url:"https://nusaifait.edu.bd/",
  tags:["Software","Digital Platforms","TVET Systems","AI & Verification"]
 },
];

// ---- দক্ষতা (Expertise): ["শিরোনাম","বিবরণ"] ----
export const expertise = [
 ["Technology Entrepreneurship","Building and guiding technology-led initiatives and service models."],
 ["Strategic Planning","Translating organizational goals into practical roadmaps and priorities."],
 ["IT & Digital Management","Coordinating digital systems, infrastructure and technology operations."],
 ["Digital Transformation","Modernizing institutional processes through fit-for-purpose technology."],
 ["Website & Software Development","Planning and delivering web platforms and custom software solutions."],
 ["Database Architecture","Designing structured data models and reliable information workflows."],
 ["Business Development","Developing services, partnerships and sustainable organizational capability."],
 ["Project Management","Managing scope, delivery priorities, coordination and quality."],
 ["Institutional Digitalization","Building digital tools for education, healthcare and institutional services."],
 ["AI & Technology Innovation","Exploring responsible AI-assisted systems and verification workflows."],
];

// ---- প্রকল্পসমূহ (Projects): ওয়েবসাইট না থাকলে url:null ----
export const projects = [
 {name:"ISISC TMS",type:"Training Management System",desc:"An institutional training management and application/evaluation platform supporting structured workflows for training providers and programme administration.",status:"Live platform · ongoing development",url:"https://isisctms.com/",tags:["TMS","Institutional systems","Workflow automation"]},
 {name:"SKILLNEX",type:"Learning & career ecosystem",desc:"A unified digital ecosystem concept connecting learning, skills development, career opportunities and professional growth.",status:"Concept & platform planning",url:null,tags:["LMS","Skills","Career"]},
 {name:"BSTPS Digital Platform",type:"Website & membership portal",desc:"A digital presence and membership portal initiative for an institutional professional community.",status:"Website available",url:"https://bstps.org/",tags:["Membership","Web platform"]},
 {name:"Standard Care",type:"Healthcare & home care platform",desc:"A digital platform for a healthcare and home-care service provider, supporting service information and online engagement.",status:"Website available",url:"https://standardcarebd.com/",tags:["Healthcare","Digital services"]},
 {name:"BPNCOS Digital Platform",type:"Institutional digital initiative",desc:"A digital platform initiative for the Bangladesh Private Nursing College Owner’s Society.",status:"Initiative",url:null,tags:["Institutional platform","Nursing education"]},
 {name:"MITU Group Education Portal",type:"Education portal",desc:"An online education portal initiative for institutional information and digital access.",status:"Portal available",url:"https://www.mitugroup.edu.bd/portal",tags:["Education","Portal"]},
 {name:"ISISC AI EIV",type:"Evidence integrity & verification",desc:"An AI-assisted initiative exploring document verification, duplicate detection and evidence-integrity workflows.",status:"Research & development",url:null,tags:["AI-assisted verification","Document integrity"]},
];

// ---- প্রযুক্তি (Technology focus) ----
export const technologies = ["Artificial Intelligence","Document Authentication","Duplicate Document Detection","Digital Evidence Verification","Learning & Training Systems","Database & Secure Platforms","Institutional Automation"];

// ---- পেশাগত যাত্রা (Journey): ["শিরোনাম","বিবরণ"] ----
export const journey = [
 ["Entrepreneurship & organizational development","Establishing and guiding purpose-led organizational initiatives."],
 ["Education & healthcare sector initiatives","Supporting institutional services, training and digital access."],
 ["Technology & digital platform development","Developing web platforms and systems around real operational needs."],
 ["Institutional digital transformation","Connecting workflows, information and services through technology."],
 ["AI-assisted technology initiatives","Exploring document integrity, verification and responsible automation."],
];

// ---- গ্যালারি (Gallery): cat দিয়ে ফিল্টার বাটন তৈরি হয় ----
export const gallery = [
 {src:"/images/portrait-1.webp",label:"Professional portrait",cat:"Professional"},
 {src:"/images/portrait-5.webp",label:"Corporate leadership",cat:"Professional"},
 {src:"/images/portrait-2.webp",label:"Reading & personal development",cat:"Reading & lifestyle"},
 {src:"/images/portrait-3.webp",label:"Reading & personal development",cat:"Reading & lifestyle"},
 {src:"/images/portrait-4.webp",label:"Outdoor reading",cat:"Reading & lifestyle"},
];
