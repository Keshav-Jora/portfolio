document.documentElement.classList.add("has-js");
const motionReduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const DATA = {
  skills: [
    {domain:"Programming",used:["Python","JavaScript","TypeScript"],evidence:"SentinelScan · claim review · CareerOS" ,learning:["C / C++"]},
    {domain:"Web engineering",used:["HTML","CSS","React 19","Vite","Tailwind CSS"],evidence:"CareerOS Lite · CryptoTrace"},
    {domain:"Backend and data",used:["Firebase Auth","Firestore","SQLite","LocalStorage","Provider APIs"],evidence:"CareerOS Lite · CryptoTrace" ,learning:["REST API integration"]},
    {domain:"Applied AI",used:["Gemini","OpenCV","NanoDet-Plus (ONNX)","ONNX Runtime"],evidence:"Claim review · SentinelScan",learning:["Model evaluation"]},
    {domain:"Embedded systems",used:["Arduino Uno","HC-SR04","IR sensor","Moisture sensor","Rain sensor","Servo","USB serial"],evidence:"SentinelScan · Greenovation",learning:["Sensor calibration"]},
    {domain:"Interactive media",used:["Three.js / WebGL","Canvas 2D","Web Audio API","CustomTkinter","Motion"],evidence:"The Grand Diwali Celebration · CareerOS Lite · SentinelScan"},
    {domain:"Developer tools",used:["Git","GitHub","VS Code"],evidence:"Git + GitHub across the project index; VS Code for development",learning:["Build and deployment workflows","Data structures and algorithms"]}
  ],
  projects: [
    {id:"sentinel",name:"SentinelScan AI",category:"Embedded systems",tags:["embedded","ai"],repo:"https://github.com/Keshav-Jora/SentinelScan-AI",image:"assets/sentinelscan-illustration.webp",alt:"Illustrative hardware render of an Arduino Uno, HC-SR04 ultrasonic sensor and servo; it represents the system layout",artLabel:"Illustrative system render",summary:"Arduino distance and servo telemetry in a Python desktop dashboard, with a separate webcam-inference path.",stack:"Arduino Uno / HC-SR04 / servo / Python / CustomTkinter / OpenCV / NanoDet-Plus ONNX / ONNX Runtime",overview:"SentinelScan pairs an Arduino Uno range scanner with a Python desktop dashboard and a separate, user-controlled webcam inference path.",implementation:"The HC-SR04 and servo-angle readings travel over USB serial to a CustomTkinter interface. Local event records capture the observations. Webcam processing uses OpenCV with NanoDet-Plus through ONNX Runtime as a separate path.",decision:"Keep device telemetry, local records, and webcam inference as distinct parts of the application.",caseStudy:{problem:"Make range and sweep-angle readings from an Arduino bench setup easy to monitor and review.",contribution:"Built the Windows desktop application and Arduino prototype.",features:"HC-SR04 distance readings, servo sweep telemetry, serial communication, local event records, and user-controlled webcam inference."},architectureLabel:"SentinelScan AI",architecture:"Arduino Uno + HC-SR04 + servo → USB serial → Python / CustomTkinter dashboard and local event records. Webcam inference runs as a separate OpenCV / ONNX Runtime path."},
    {id:"careeros",name:"CareerOS Lite",category:"Product engineering",tags:["web","ai"],repo:"https://github.com/Keshav-Jora/CareerOS-Lite",live:"https://career-os-lite.vercel.app/",art:"career-architecture",artLabel:"Client / modules / services",summary:"A React and TypeScript workspace for career opportunities, goals, tasks, notes, milestones and progress.",stack:"React 19 / TypeScript 5.8 / Vite 6 / Firebase / Firestore / Tailwind CSS 4 / Motion / Recharts",overview:"CareerOS Lite brings student career planning into a React and TypeScript workspace, with modular records and configured provider integrations.",implementation:"Views and hooks organize opportunities, goals, tasks, notes, milestones and progress. Firebase services support cloud persistence, with browser storage for local records and configurable Nova AI providers.",decision:"Keep career modules in focused views and route persistence through service layers.",caseStudy:{problem:"Keep a student's career records and next actions together in one workspace.",contribution:"Built the web application with its views, hooks, Firebase services and browser-storage support.",features:"Opportunity tracking, goals and tasks, notes, milestones, progress views, certificate records, and Nova AI provider integrations."},architectureLabel:"CareerOS Lite",architecture:"React and TypeScript client → career modules and Nova AI routing → configured provider services and Firebase / Firestore, with browser-storage support."},
    {id:"damage",name:"AI Damage Claim Verification",category:"Applied AI",tags:["ai","web"],repo:"https://github.com/Keshav-Jora/AI-Damage-Claim-Verification-System",image:"assets/claim-review-illustration.webp",alt:"Illustrative vehicle-damage evidence review concept",artLabel:"Evidence-review concept",summary:"A Python evidence-review prototype compares structured claim details with image-analysis findings.",stack:"Python / Gemini 2.5 Flash / Pillow / Pandas",overview:"The pipeline compares a written claim with image evidence and organizes the result for human review.",implementation:"Structured claim input and submitted images pass through text parsing, Gemini vision analysis, typed output normalization, and rule comparison. Results are written to CSV.",decision:"Keep supported, contradicted, and insufficient-information outcomes distinct so the evidence remains reviewable.",caseStudy:{problem:"Compare details in a claim with findings extracted from submitted vehicle-damage images.",contribution:"Implemented the Python claim-review pipeline represented by the repository.",features:"Structured claim input, image analysis, claim comparison, and supported, contradicted, or insufficient-information outcomes."},architectureLabel:"AI Damage Claim Verification",architecture:"Structured claim + image evidence → parsing and image analysis → rule comparison → supported, contradicted, or insufficient-information review result."},
    {id:"diwali",name:"The Grand Diwali Celebration",category:"Interactive web",tags:["interactive","web"],repo:"https://github.com/Keshav-Jora/diwali-3d-celebration",live:"https://keshav-jora.github.io/diwali-3d-celebration/",image:"assets/diwali-courtyard-illustration.webp",alt:"Illustrative architectural courtyard concept for the interactive Diwali project",artLabel:"Courtyard concept",summary:"A browser-based Three.js celebration with a lit courtyard, fireworks, mini-games and a greeting studio.",stack:"JavaScript / Three.js / WebGL / Canvas / Web Audio API",overview:"Explore a procedural courtyard and its lighting, launch fireworks, play four mini-games, and create a personalized greeting.",implementation:"Three.js and WebGL render the courtyard and interactions. Canvas creates a downloadable greeting, while Web Audio supplies sound.",decision:"Build the scene and visitor interactions in the browser with procedural geometry and local state.",caseStudy:{problem:"Create an interactive Diwali experience visitors can explore and personalize in the browser.",contribution:"Built the 3D scene and browser interactions represented by the project.",features:"Courtyard lighting, diya interactions, fireworks, sky lanterns, four mini-games, and a personalized greeting studio."},architectureLabel:"The Grand Diwali Celebration",architecture:"Browser interface → Three.js / WebGL courtyard → lighting and visitor interactions → mini-games and Canvas greeting studio."},
    {id:"cryptotrace",name:"CryptoTrace",category:"Investigation tools",tags:["web"],repo:"https://github.com/Keshav-Jora/CRYPTO-TRACE-",live:"https://crypto-trace-gold.vercel.app/",art:"network",artLabel:"Illustrative transaction graph",summary:"A transaction-tracing workspace for bounded wallet-flow exploration, evidence review and case exports.",stack:"React / Vite / FastAPI / SQLite",overview:"CryptoTrace combines bounded transaction exploration, a wallet relationship graph, an evidence ledger, and case exports.",implementation:"The React interface connects to FastAPI services and SQLite case records. Wallet traversal is bounded and cycle-safe; PDF, CSV, and JSON exports preserve the review trail.",decision:"Treat graph links, risk scores, and trace confidence as review signals grounded in transaction records.",caseStudy:{problem:"Give reviewers a structured way to explore transaction flows and retain supporting evidence.",contribution:"Extended the upstream project in a separate fork. Six unique commits cover implementation, graph interactions, provider-origin configuration, and documentation.",features:"Wallet relationship graph, bounded transaction traversal, evidence review, case history, separate risk and trace-confidence signals, and PDF / CSV / JSON export."},architectureLabel:"CryptoTrace",architecture:"React interface → FastAPI services → blockchain data providers → bounded transaction traversal → relationship graph, evidence ledger, cases and exports."},
    {id:"greenovation",name:"Greenovation 3.0",category:"Embedded systems / sustainability",tags:["embedded"],image:"assets/greenovation-flow.svg",alt:"Illustrated Arduino waste collection and smart-segregation flow with sensor inputs and servo control",artLabel:"Sensor-to-servo process",summary:"A four-member Arduino project for waste collection and smart segregation, led by Keshav.",stack:"Arduino / ultrasonic / IR / moisture / rain sensors / servo motor",overview:"Greenovation 3.0 explored Arduino-based waste collection and smart segregation as a four-member team project.",implementation:"Ultrasonic, IR, moisture and rain sensors feed the prototype's controller, with servo-controlled mechanisms for collection and sorting.",decision:"Keep the sensor-to-controller-to-servo path visible as the core project workflow.",caseStudy:{problem:"Explore a sensor-driven approach to waste collection and smart segregation.",contribution:"Led a four-member team developing the Arduino-based prototype.",features:"Ultrasonic, IR, moisture and rain sensor inputs with servo-controlled collection and segregation mechanisms."},architectureLabel:"Greenovation 3.0",architecture:"Waste intake → ultrasonic / IR / moisture / rain sensors → Arduino processing → servo-controlled collection and segregation."},
    {id:"resilience",name:"ResilienceIQ",category:"Disaster-response challenge",tags:["ai"],art:"satellite",artLabel:"Satellite-to-road workflow concept",summary:"An ISRO hackathon concept for satellite-image road extraction and disaster-response route planning.",stack:"Satellite imagery / image segmentation / graph-based network analysis",overview:"Team ResilienceIQ explored satellite imagery and AI/ML concepts for road-network extraction and disaster-response mapping.",implementation:"The Challenge 4 workflow connects satellite imagery, candidate road segmentation, graph-based network analysis, and route-planning concepts.",decision:"Use the extracted road network as a planning input for response teams.",caseStudy:{problem:"Explore how road-network information from satellite imagery can support disaster-response planning.",contribution:"Led Team ResilienceIQ in Challenge 4 of the ISRO Bharatiya Antariksh Hackathon 2026.",features:"Satellite imagery, road extraction, graph-based network analysis, and response-route planning concepts."},architectureLabel:"ResilienceIQ",architecture:"Satellite imagery → candidate road extraction → graph-based road network → disaster-response route-planning concept."}
  ],
  certifications: [],
  experience: [
    {category:"professional",priority:"primary",period:"MAY–JUNE 2026 · REMOTE",type:"IBM",title:"Web Development Intern",description:"Completed a one-month remote web development internship."},
    {category:"professional",priority:"primary",period:"OCTOBER 2026–PRESENT · REMOTE",type:"AVINYAFLOW",title:"AI Data Annotator Intern",description:"Transcribe and annotate speech, review unclear segments, identify ambiguous audio, and follow quality requirements."},
    {experienceId:"resilience-iq",category:"hackathon",priority:"primary",period:"ISRO BHARATIYA ANTARIKSH HACKATHON 2026 · CHALLENGE 4",type:"TEAM LEAD",title:"ResilienceIQ",description:"Led a team exploring satellite-image road extraction, graph-based network analysis, and disaster-response route-planning concepts.",projectId:"resilience"},
    {category:"hackathon",priority:"primary",period:"SMART INDIA HACKATHON",type:"TEAM PROJECT",title:"CryptoTrace",description:"Developed a blockchain fund-flow tracing prototype with transaction exploration, wallet graphs, evidence review, and case exports.",projectId:"cryptotrace"},
    {category:"project",priority:"leadership",period:"GREENOVATION 3.0 · FOUR-MEMBER TEAM",type:"PROJECT LEAD",title:"Waste collection and smart segregation",description:"Led a four-member team developing an Arduino prototype with ultrasonic, IR, moisture, and rain sensors plus servo-controlled mechanisms.",projectId:"greenovation"},
    {category:"hackathon",period:"TECHFEST IIT BOMBAY · JAIPUR ZONALS · INNOVATEX",type:"TEAM NOTION",title:"DustAction",description:"Built a software prototype using structured synthetic data to flag missing, outdated, and inconsistent construction-dust records."},
    {experienceId:"adobe-hackathon",category:"hackathon",period:"ADOBE UNIVERSITY HACKATHON",type:"TEAM REYONS",title:"Adobe University Hackathon — Team Reyons",description:"Participated in the university hackathon with Team Reyons."},
    {category:"hackathon",period:"INDIA.RUNS · REDROB + HACK2SKILL",type:"TEAM CONTRIBUTION",title:"System architecture and pitch deck",description:"Contributed system architecture and pitch-deck work for a multi-agent AI career-platform concept."},
    {category:"project",period:"WASTE IMPACT ANALYSIS",type:"WEB PROJECT",title:"Smart Waste Impact Analyzer",description:"Built a separate workflow for waste entries, lifecycle-emission estimates, a Python calculation layer, and a cumulative log."},
    {category:"project",period:"HACKERRANK ORCHESTRATE",type:"MULTIMODAL EVIDENCE REVIEW",title:"Insurance-claim evidence workflow",description:"Mapped a workflow for reviewing insurance-claim evidence across documents, images, and structured data."}
  ],
  learningEntries:[
    {title:"Microsoft AI Skills Passport",kind:"Learning programme",source:"Microsoft"},
    {title:"Microsoft AI Skills Fest 2026",kind:"Learning event",source:"Microsoft"},
    {title:"Introduction to Claude Cowork",kind:"Course completion",source:"Anthropic"},
    {title:"MongoDB Basics for Students",kind:"Course completion",source:"MongoDB"},
    {title:"Deloitte Australia Technology Job Simulation",kind:"Job simulation",source:"Deloitte · Forage"},
    {title:"AI/ML for Geodata Analytics",kind:"Learning programme",source:"IIRS–ISRO"},
    {title:"GirlScript Summer of Code 2026 · AI Agents track",kind:"Programme selection",source:"GirlScript Summer of Code"}
  ],
  contact: [
    {label:"LinkedIn",iconAsset:"assets/linkedin-mark.svg",href:"https://www.linkedin.com/in/keshav-j-ab6bb1375/",display:"linkedin.com/in/keshav-j-ab6bb1375"},
    {label:"Email",iconAsset:"assets/email-mark.svg",href:"mailto:kesujora01@gmail.com",display:"kesujora01@gmail.com"},
    {label:"GitHub",iconAsset:"assets/tech-logos/github.svg",href:"https://github.com/Keshav-Jora",display:"github.com/Keshav-Jora"},
    {label:"Resume",iconAsset:"assets/pdf-mark.svg",href:"Keshav_Jora_SaaS_Internship_Resume.pdf",display:"Download resume / PDF"}
  ]
};

const skillsGrid=document.getElementById("skills-grid");
const verifiedTechIcons={"JavaScript":"javascript","TypeScript":"typescript","Python":"python","HTML":"html5","CSS":"css3","React 19":"react","Vite":"vite","Tailwind CSS":"tailwindcss","Firebase Auth":"firebase","Firestore":"firebase","OpenCV":"opencv","Three.js / WebGL":"threejs","Arduino Uno":"arduino","Git":"git","GitHub":"github"};
const learningSkillList=[];
DATA.skills.forEach(group=>{
  const article=document.createElement("article");article.className="skill-domain";
  const title=document.createElement("h3");title.textContent=group.domain;
  const list=document.createElement("ul");list.className="skill-list";
  group.used.forEach(skill=>{const item=document.createElement("li");item.className="skill-chip";const iconPath=verifiedTechIcons[skill];if(iconPath){const icon=document.createElement("img");icon.className="skill-logo";icon.src="assets/tech-logos/"+iconPath+".svg";icon.alt="";icon.width=18;icon.height=18;icon.loading="lazy";icon.decoding="async";item.appendChild(icon);}const name=document.createElement("span");name.textContent=skill;item.appendChild(name);list.appendChild(item);});
  article.append(title,list);if(group.evidence){const evidence=document.createElement("p");evidence.className="skill-evidence";evidence.textContent=group.evidence;article.appendChild(evidence);}skillsGrid.appendChild(article);
  (group.learning||[]).forEach(skill=>learningSkillList.push({skill,domain:group.domain}));
});
const skillsLearning=document.getElementById("skills-learning");
if(learningSkillList.length){const title=document.createElement("h3");title.id="skills-learning-title";title.textContent="Currently strengthening";const intro=document.createElement("p");intro.textContent="Fundamentals and workflows I'm building through coursework and project work.";const list=document.createElement("ul");list.className="skills-learning-list";learningSkillList.forEach(({skill,domain})=>{const item=document.createElement("li");const name=document.createElement("strong");name.textContent=skill;const area=document.createElement("span");area.textContent=domain;item.append(name,area);list.appendChild(item);});skillsLearning.append(title,intro,list);}
const projectRail=document.getElementById("project-rail");
const projectDialog=document.createElement("dialog");projectDialog.className="project-detail-dialog";projectDialog.setAttribute("aria-labelledby","project-dialog-title");projectDialog.setAttribute("aria-describedby","project-dialog-overview");
projectDialog.innerHTML='<div class="project-dialog-topline"><span class="eyebrow" id="project-dialog-category"></span><button type="button" class="project-dialog-close" aria-label="Close project details">Close <span aria-hidden="true">&times;</span></button></div><h2 id="project-dialog-title"></h2><p class="project-dialog-overview" id="project-dialog-overview"></p><div class="project-detail-feature"><figure class="project-detail-visual" id="project-detail-visual"></figure><section class="project-detail-map" aria-labelledby="project-detail-map-title"><div class="project-detail-map-head"><h3 id="project-detail-map-title">Project flow</h3><span>SELECT A COMPONENT</span></div><ol id="project-detail-flow" class="project-detail-flow"></ol><p id="project-detail-flow-note" class="project-detail-flow-note" aria-live="polite"></p><dl class="project-flow-facts"><div><dt>INPUT</dt><dd id="project-flow-input"></dd></div><div><dt>OUTPUT</dt><dd id="project-flow-output"></dd></div><div><dt>TOOLS</dt><dd id="project-flow-technology"></dd></div><div><dt>DESIGN CHOICE</dt><dd id="project-flow-decision"></dd></div></dl></section></div><div class="project-dialog-content" id="project-dialog-content"></div><div class="project-dialog-links" id="project-dialog-links"></div>';
projectRail.closest(".project-carousel-wrap").appendChild(projectDialog);
let projectDialogReturnFocus=null;
function closeProjectDialog(){if(projectDialog.open)projectDialog.close();}
projectDialog.querySelector(".project-dialog-close").addEventListener("click",closeProjectDialog);
projectDialog.addEventListener("click",event=>{if(event.target===projectDialog)closeProjectDialog();});
projectDialog.addEventListener("close",()=>{document.documentElement.classList.remove("project-dialog-open");const liveVisual=document.getElementById("project-detail-visual");liveVisual.replaceChildren();liveVisual.classList.remove("is-live");const target=projectDialogReturnFocus;projectDialogReturnFocus=null;if(target&&target.isConnected)requestAnimationFrame(()=>target.focus());});
function addProjectDialogLink(container,label,url){if(!url)return;const link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener noreferrer";link.textContent=label;link.setAttribute("aria-label",label+" for "+document.getElementById("project-dialog-title").textContent+" (opens in a new tab)");container.appendChild(link);}
function showProjectFlowComponent(component){document.getElementById("project-detail-flow-note").textContent=component.summary;document.getElementById("project-flow-input").textContent=component.input;document.getElementById("project-flow-output").textContent=component.output;document.getElementById("project-flow-technology").textContent=component.technology;document.getElementById("project-flow-decision").textContent=component.decision;}
function openProjectDialog(project,trigger){
  projectDialogReturnFocus=trigger;
  document.getElementById("project-dialog-category").textContent=project.category;
  document.getElementById("project-dialog-title").textContent=project.name;
  document.getElementById("project-dialog-overview").textContent=project.overview;
  const visual=document.getElementById("project-detail-visual");visual.replaceChildren();visual.hidden=false;
  const isLivePreview=["diwali","cryptotrace"].includes(project.id)&&Boolean(project.live);
  if(isLivePreview){
    const frame=document.createElement("iframe");frame.title=project.name+" interactive project preview";frame.src=project.live;frame.loading="eager";frame.referrerPolicy="strict-origin-when-cross-origin";frame.setAttribute("sandbox","allow-scripts allow-same-origin allow-forms allow-downloads");frame.setAttribute("allow","fullscreen");visual.classList.add("is-live");visual.appendChild(frame);const caption=document.createElement("figcaption");caption.textContent=project.id==="diwali"?"Interactive Three.js experience":"Interactive transaction explorer";visual.appendChild(caption);
  }else if(project.image&&project.id!=="careeros"){
    const image=document.createElement("img");image.src=project.image;image.alt=project.alt;image.loading="eager";image.decoding="async";visual.appendChild(image);const caption=document.createElement("figcaption");caption.textContent=project.artLabel;visual.appendChild(caption);
  }else{
    visual.hidden=true;visual.classList.remove("is-live");
  }
  const feature=document.querySelector(".project-detail-feature");feature.classList.toggle("map-only",visual.hidden);
  const map=architectureData[project.id],flow=document.getElementById("project-detail-flow"),flowNote=document.getElementById("project-detail-flow-note");flow.replaceChildren();
  if(map){map.components.forEach((component,index)=>{const li=document.createElement("li"),button=document.createElement("button");button.type="button";button.className="project-flow-node";button.setAttribute("aria-pressed",String(index===0));button.innerHTML='<span>'+String(index+1).padStart(2,"0")+'</span><strong></strong><i aria-hidden="true">&#8594;</i>';button.querySelector("strong").textContent=component.short;button.addEventListener("click",()=>{flow.querySelectorAll("button").forEach(node=>node.setAttribute("aria-pressed",String(node===button)));showProjectFlowComponent(component);});li.appendChild(button);flow.appendChild(li);if(index===0)showProjectFlowComponent(component);});}
  const content=document.getElementById("project-dialog-content");content.replaceChildren();const facts=project.caseStudy||{};
  const narrative={
    sentinel:[["Problem addressed",facts.problem],["My contribution",facts.contribution],["Device and camera paths",project.implementation],["Data flow",project.architecture],["Engineering choice",project.decision],["Technologies",project.stack]],
    careeros:[["Problem addressed",facts.problem],["My contribution",facts.contribution],["Career workspace",facts.features],["Persistence and provider flow",project.architecture],["Application structure",project.implementation],["Technologies",project.stack]],
    damage:[["Problem addressed",facts.problem],["My contribution",facts.contribution],["Evidence workflow",project.implementation],["Review outcomes",facts.features],["Comparison approach",project.decision],["Technologies",project.stack]],
    diwali:[["Experience",facts.problem],["My contribution",facts.contribution],["Scene and interactions",facts.features],["Rendering and browser flow",project.architecture],["Technologies",project.stack]],
    cryptotrace:[["Investigation workflow",facts.problem],["Project contribution",facts.contribution],["Graph and evidence",facts.features],["Service flow",project.architecture],["Case exports",project.implementation],["Technologies",project.stack]],
    greenovation:[["Project focus",facts.problem],["Team leadership",facts.contribution],["Sensors and mechanisms",facts.features],["Sensor-to-servo flow",project.implementation],["Technologies",project.stack]],
    resilience:[["Challenge focus",facts.problem],["Team leadership",facts.contribution],["Road-network workflow",project.implementation],["Response-planning concept",facts.features],["Technologies",project.stack]]
  }[project.id]||[];
  narrative.forEach(([heading,copy])=>{if(!copy)return;const section=document.createElement("section");section.className="project-detail-field";const title=document.createElement("h3");title.textContent=heading;const paragraph=document.createElement("p");paragraph.textContent=copy;section.append(title,paragraph);content.appendChild(section);});
  const links=document.getElementById("project-dialog-links");links.replaceChildren();addProjectDialogLink(links,"GitHub Repository",project.repo);addProjectDialogLink(links,"View Project",project.live);
  document.documentElement.classList.add("project-dialog-open");if(!projectDialog.open)projectDialog.showModal();projectDialog.querySelector(".project-dialog-close").focus();
}
DATA.projects.forEach((project,index)=>{
  const card=document.createElement("article");card.className="project-rail-card";card.dataset.projectCategory=project.tags.join(" ");card.dataset.projectId=project.id;
  const art=document.createElement("div");art.className="project-rail-art"+(project.art?" project-art-"+project.art:"");
  if(project.image){const image=document.createElement("img");image.src=project.image;image.alt=project.alt;image.loading="lazy";image.decoding="async";image.width=1536;image.height=1024;art.appendChild(image);}
  else if(project.id==="careeros"){const diagram=document.createElement("div");diagram.className="career-rail-diagram";diagram.setAttribute("aria-hidden","true");diagram.innerHTML="<span><b>React client</b><small>TypeScript</small></span><i></i><span><b>Career modules</b><small>Views + hooks</small></span><i></i><span><b>Services</b><small>Firebase + local</small></span>";art.appendChild(diagram);}
  else {const graph=document.createElement("div");graph.className="atlas-visual";graph.setAttribute("aria-hidden","true");graph.innerHTML=project.art==="network"?"<i></i><i></i><i></i><i></i><i></i><b></b><b></b><b></b><b></b>":"<i></i><i></i><i></i><b></b><b></b>";art.appendChild(graph);}
  const artLabel=document.createElement("span");artLabel.textContent=project.artLabel;art.appendChild(artLabel);
  const body=document.createElement("div");body.className="project-card-body";
  const meta=document.createElement("span");meta.className="project-rail-meta";const indexText=document.createElement("span");indexText.textContent=String(index+1).padStart(2,"0")+" / "+project.category.toUpperCase();const categoryText=document.createElement("span");categoryText.textContent=project.tags.join(" + ").toUpperCase();meta.append(indexText,categoryText);
  const title=document.createElement("h3");title.textContent=project.name;const summary=document.createElement("p");summary.className="project-rail-summary";summary.textContent=project.summary;const tech=document.createElement("p");tech.className="project-rail-tech";tech.textContent=project.stack;
  const actions=document.createElement("div");actions.className="project-card-actions";actions.setAttribute("aria-label",project.name+" actions");
  const addExternalAction=(label,url)=>{if(!url)return;const actionLink=document.createElement("a");actionLink.href=url;actionLink.target="_blank";actionLink.rel="noopener noreferrer";actionLink.textContent=label;actionLink.setAttribute("aria-label",label+" for "+project.name+" (opens in a new tab)");actions.appendChild(actionLink);};
  if(project.live)addExternalAction("View Project",project.live);if(project.repo)addExternalAction("GitHub Repository",project.repo);
  const detailsButton=document.createElement("button");detailsButton.type="button";detailsButton.className="project-details-trigger";detailsButton.textContent="Project Details";detailsButton.setAttribute("aria-haspopup","dialog");detailsButton.setAttribute("aria-label","Project Details: "+project.name);detailsButton.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();openProjectDialog(project,detailsButton);});actions.appendChild(detailsButton);
  body.append(meta,title,summary,tech,actions);card.append(art,body);projectRail.appendChild(card);
});

const certGrid=document.getElementById("certs-grid");
DATA.certifications.forEach(cert => {
  const article=document.createElement("article"); article.className="cert-card";
  const label=document.createElement("p"); label.className="eyebrow"; label.textContent=cert.issuer;
  const title=document.createElement("h3"); title.textContent=cert.title;
  const score=document.createElement("p"); score.className="cert-score"; score.textContent=cert.score;
  article.append(label,title,score); certGrid.appendChild(article);
});
const learningEntryList=document.getElementById("learning-entry-list");
DATA.learningEntries.forEach(entry=>{const item=document.createElement("li");const kind=document.createElement("span");kind.className="learning-kind";kind.textContent=entry.kind;const title=document.createElement("strong");title.textContent=entry.title;const source=document.createElement("small");source.textContent=entry.source;item.append(kind,title,source);learningEntryList.appendChild(item);});
const timeline=document.getElementById("timeline");
DATA.experience.forEach(entry=>{
  const article=document.createElement("article");article.className="timeline-entry cursor-surface"+(entry.priority?" timeline-entry-"+entry.priority:"");article.dataset.category=entry.category;if(entry.experienceId)article.dataset.experienceId=entry.experienceId;
  const meta=document.createElement("div");meta.className="timeline-meta";
  const period=document.createElement("span");period.textContent=entry.period;
  const type=document.createElement("span");type.textContent=entry.type;
  meta.append(period,type);
  const title=document.createElement("h3");title.textContent=entry.title;
  const description=document.createElement("p");description.textContent=entry.description;
  article.append(meta,title,description);
  if(entry.projectId){const project=DATA.projects.find(item=>item.id===entry.projectId);if(project){const projectButton=document.createElement("button");projectButton.type="button";projectButton.className="timeline-project-link";projectButton.textContent="Open project details: "+project.name;projectButton.setAttribute("aria-haspopup","dialog");projectButton.addEventListener("click",()=>openProjectDialog(project,projectButton));article.appendChild(projectButton);}}
  timeline.appendChild(article);
});
const contactLinks=document.getElementById("contact-links");
DATA.contact.forEach(contact => {
  const link=document.createElement("a"); link.className="contact-link-card"; link.href=contact.href;
  const icon=document.createElement("span");icon.className="contact-link-icon";icon.setAttribute("aria-hidden","true");if(contact.iconAsset){const image=document.createElement("img");image.src=contact.iconAsset;image.alt="";image.width=22;image.height=22;if(contact.label==="Email"){link.classList.add("contact-link-email");image.classList.add("contact-email-mark");}icon.appendChild(image);}else icon.textContent=contact.icon||"";
  const label=document.createElement("span"); label.className="contact-link-label"; label.textContent=contact.label;
  const value=document.createElement("span"); value.className="contact-link-value"; value.textContent=contact.display;
  link.append(icon,label,value);
  if(contact.href.startsWith("http")){link.target="_blank";link.rel="noopener noreferrer";}
  if(contact.label==="Resume")link.download="Keshav-Jora-Resume.pdf";
  contactLinks.appendChild(link);
});

const timelineFilters=[...document.querySelectorAll("[data-timeline-filter]")];
const timelineStatus=document.getElementById("timeline-status");
timelineFilters.forEach(button=>button.addEventListener("click",()=>{
  const category=button.dataset.timelineFilter;
  timelineFilters.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
  let visible=0;document.querySelectorAll(".timeline-entry").forEach(entry=>{const show=category==="all"||entry.dataset.category===category;entry.hidden=!show;if(show)visible++;});
  timelineStatus.textContent=category==="all"?"":visible+" "+button.textContent.toLowerCase()+" "+(visible===1?"entry.":"entries.");
}));
// Motion preference is shared by scroll, reveal, carousel, intro, and parallax behaviors.
const finePointer=window.matchMedia("(pointer: fine)").matches;const contactCards=[...document.querySelectorAll(".contact-link-card")];
if(finePointer&&!motionReduced&&contactCards.length){
  let contactFrame=0,lastContactPointer=null;
  const updateContactProximity=()=>{contactFrame=0;if(!lastContactPointer)return;const{x,y}=lastContactPointer;contactCards.forEach(card=>{const rect=card.getBoundingClientRect(),dx=x-(rect.left+rect.width/2),dy=y-(rect.top+rect.height/2),strength=Math.max(0,1-Math.hypot(dx,dy)/220);card.style.setProperty("--proximity",strength.toFixed(3));card.style.setProperty("--proximity-scale",(1+strength*.035).toFixed(3));card.style.setProperty("--spot-x",Math.max(0,Math.min(100,(x-rect.left)/rect.width*100)).toFixed(1)+"%");card.style.setProperty("--spot-y",Math.max(0,Math.min(100,(y-rect.top)/rect.height*100)).toFixed(1)+"%");});};
  contactLinks.addEventListener("pointermove",event=>{lastContactPointer={x:event.clientX,y:event.clientY};if(!contactFrame)contactFrame=requestAnimationFrame(updateContactProximity);},{passive:true});
  contactLinks.addEventListener("pointerleave",()=>{lastContactPointer=null;if(contactFrame){cancelAnimationFrame(contactFrame);contactFrame=0;}contactCards.forEach(card=>{card.style.removeProperty("--proximity");card.style.removeProperty("--proximity-scale");card.style.removeProperty("--spot-x");card.style.removeProperty("--spot-y");});},{passive:true});
}
const themeToggle=document.getElementById("theme-toggle");
let activeTheme="light";
try{activeTheme=localStorage.getItem("kj-theme")==="dark"?"dark":"light";}catch(error){}
document.documentElement.dataset.theme=activeTheme;
function syncThemeControl(){
  const target=activeTheme==="dark"?"light":"dark";
  themeToggle.setAttribute("aria-label","Switch to "+target+" theme");
  themeToggle.title="Switch to "+target+" theme";
  themeToggle.setAttribute("aria-pressed",String(activeTheme==="light"));
}
syncThemeControl();
let themeTimer;
themeToggle.addEventListener("click",()=>{
  activeTheme=activeTheme==="dark"?"light":"dark";
  if(!motionReduced)document.documentElement.classList.add("theme-transition");
  document.documentElement.dataset.theme=activeTheme;syncThemeControl();
  try{localStorage.setItem("kj-theme",activeTheme);}catch(error){}
  window.clearTimeout(themeTimer);themeTimer=window.setTimeout(()=>document.documentElement.classList.remove("theme-transition"),motionReduced?0:360);
});

// Native scrolling stays in control; this observer only adds restrained reveals and state.
const navToggle=document.querySelector(".nav-toggle");
const primaryNav=document.getElementById("primary-navigation");
function setNavigationOpen(open){
  navToggle.setAttribute("aria-expanded",String(open));
  navToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  primaryNav.classList.toggle("is-open",open);
}
navToggle.addEventListener("click",()=>setNavigationOpen(navToggle.getAttribute("aria-expanded")!=="true"));
primaryNav.addEventListener("click",event=>{if(event.target.closest("a"))setNavigationOpen(false);});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&navToggle.getAttribute("aria-expanded")==="true"){setNavigationOpen(false);navToggle.focus();}});
window.addEventListener("resize",()=>{if(window.innerWidth>820)setNavigationOpen(false);},{passive:true});
const revealTargets=document.querySelectorAll(".reveal,.reveal-left,.reveal-right,.section-heading,.project-feature,.project-card,.project-rail-card,.about-card,.skill-domain,.cert-card,.timeline-entry,.academic-milestone,.education-record,.architecture-shell");
if(!motionReduced&&"IntersectionObserver" in window){
  document.documentElement.classList.add("motion-ready");
  revealTargets.forEach((target,index)=>{target.classList.add("motion-reveal");if(target.matches(".project-rail-card,.project-card,.timeline-entry"))target.style.setProperty("--motion-delay",Math.min(index%4,3)*45+"ms");});
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}}),{threshold:.08,rootMargin:"0px 0px -4% 0px"});
  revealTargets.forEach(target=>revealObserver.observe(target));
}else revealTargets.forEach(target=>target.classList.add("visible"));
if("IntersectionObserver" in window){
  const navLinks=document.querySelectorAll(".nav-links a[data-section]");
  const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>{const active=link.dataset.section===entry.target.id;link.classList.toggle("active",active);if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");});}}),{rootMargin:"-20% 0px -65% 0px"});
  document.querySelectorAll("section[id]").forEach(section=>navObserver.observe(section));
}

// Scroll progress, section reveals, and a restrained hero grid parallax.
const progressFill=document.querySelector("#scroll-progress span");
const hero=document.querySelector(".hero");
let scrollFrame=0;
function updateScrollUI(){
  scrollFrame=0;
  const maxScroll=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  const progress=Math.max(0,Math.min(1,window.scrollY/maxScroll));
  progressFill.style.transform="scaleX("+progress+")";
  if(!motionReduced){const revealEdge=window.innerHeight*.94;revealTargets.forEach(target=>{if(!target.classList.contains("visible")){const rect=target.getBoundingClientRect();if(rect.top<revealEdge&&rect.bottom>0)target.classList.add("visible");}});}
  if(!motionReduced)hero.style.setProperty("--scroll-shift",Math.min(window.scrollY*.075,72)+"px");
  const academicTimeline=document.querySelector(".academic-timeline");if(academicTimeline){const rect=academicTimeline.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(window.innerHeight*.78-rect.top)/(rect.height+window.innerHeight*.55)));academicTimeline.style.setProperty("--academic-progress",progress.toFixed(3));}
  const experienceTrack=document.querySelector(".timeline");if(experienceTrack){const rect=experienceTrack.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(window.innerHeight*.82-rect.top)/(rect.height+window.innerHeight*.55)));experienceTrack.style.setProperty("--timeline-progress",progress.toFixed(3));}
}
window.addEventListener("scroll",()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScrollUI);},{passive:true});
window.addEventListener("resize",()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScrollUI);},{passive:true});
updateScrollUI();
if(finePointer&&!motionReduced){
  hero.addEventListener("pointermove",event=>{const rect=hero.getBoundingClientRect();hero.style.setProperty("--pointer-x",((event.clientX-rect.left)/rect.width*100).toFixed(1)+"%");hero.style.setProperty("--pointer-y",((event.clientY-rect.top)/rect.height*100).toFixed(1)+"%");},{passive:true});
  hero.addEventListener("pointerleave",()=>{hero.style.removeProperty("--pointer-x");hero.style.removeProperty("--pointer-y");},{passive:true});
  const heroArt=document.querySelector(".hero-personal");let heroArtFrame=0,heroPointerEvent=null;
  heroArt.addEventListener("pointermove",event=>{heroPointerEvent=event;if(heroArtFrame)return;heroArtFrame=requestAnimationFrame(()=>{heroArtFrame=0;const rect=heroArt.getBoundingClientRect();const x=Math.max(-1,Math.min(1,(heroPointerEvent.clientX-rect.left)/rect.width*2-1));const y=Math.max(-1,Math.min(1,(heroPointerEvent.clientY-rect.top)/rect.height*2-1));heroArt.style.setProperty("--art-x",(x*7).toFixed(1)+"px");heroArt.style.setProperty("--art-y",(y*6).toFixed(1)+"px");heroArt.style.setProperty("--art-rotate-y",(x*1.6).toFixed(2)+"deg");heroArt.style.setProperty("--art-rotate-x",(-y*1.1).toFixed(2)+"deg");heroArt.style.setProperty("--portrait-x",(x*-4).toFixed(1)+"px");heroArt.style.setProperty("--portrait-y",(y*-3).toFixed(1)+"px");});},{passive:true});
  heroArt.addEventListener("pointerleave",()=>{if(heroArtFrame){cancelAnimationFrame(heroArtFrame);heroArtFrame=0;}["--art-x","--art-y","--art-rotate-y","--art-rotate-x","--portrait-x","--portrait-y"].forEach(name=>heroArt.style.removeProperty(name));},{passive:true});
}

const architectureData={
  careeros:{caption:"CAREEROS LITE / CAREER WORKSPACE AND PERSISTENCE",paths:["M72 160H195M203 160H326M334 160H457M465 160H648","M326 160V254H457"],components:[
    {id:"client",name:"React client",short:"React client",x:10,y:49,technology:"React 19 / TypeScript",input:"Navigation and student career records.",output:"Screens, forms and dashboard summaries.",summary:"The React client presents the career workspace and its views.",decision:"Keep the interface divided into views and reusable components."},
    {id:"modules",name:"Career modules",short:"Career modules",x:30,y:49,technology:"React / TypeScript",input:"Goals, tasks, opportunities, notes and milestones.",output:"Organized career records and progress views.",summary:"The product groups student planning modules in one workspace.",decision:"Keep planning records in focused views and hooks."},
    {id:"nova",name:"Nova AI services",short:"Nova AI router",x:50,y:49,technology:"Multi-provider LLM integrations",input:"User requests and configured provider credentials.",output:"Provider-generated assistance.",summary:"The repository documents Nova AI integrations with multiple providers.",decision:"Keep provider configuration external to the public frontend."},
    {id:"firebase",name:"Cloud persistence",short:"Firebase",x:78,y:49,technology:"Firebase Auth / Firestore",input:"Authenticated user records.",output:"Cloud-backed career data.",summary:"Firebase services support authentication and Firestore sync.",decision:"Keep persistence behind service modules."},
    {id:"local",name:"Browser fallback",short:"Local fallback",x:58,y:82,technology:"Browser storage",input:"Local career records.",output:"Records kept in the current browser.",summary:"Local browser persistence supports use without active cloud sync.",decision:"Keep local storage available as a separate persistence path."}
  ]},
  sentinel:{caption:"SENTINELSCAN / DESKTOP TELEMETRY AND SEPARATE CAMERA PATH",paths:["M72 160H195M203 160H326M334 160H457M465 160H648","M326 160V254H457"],components:[
    {id:"device",name:"Arduino and sensors",short:"Arduino / sensors",x:10,y:49,technology:"Arduino Uno / HC-SR04 / servo",input:"Range measurement and sweep-angle state.",output:"Serial telemetry.",summary:"Arduino firmware reads range and controls the sensor sweep.",decision:"Keep hardware readings distinguishable from simulated values."},
    {id:"serial",name:"Serial workers",short:"USB serial",x:30,y:49,technology:"USB serial / Python",input:"Arduino telemetry.",output:"Parsed device events.",summary:"Python workers handle communication with the connected device.",decision:"Separate device work from the desktop interface thread."},
    {id:"dashboard",name:"Desktop dashboard",short:"Python dashboard",x:50,y:49,technology:"Python / CustomTkinter",input:"Parsed telemetry and device state.",output:"Desktop views and local event records.",summary:"The Windows desktop app presents range and sweep information.",decision:"Keep local event records and device state visible in the UI."},
    {id:"camera",name:"Webcam inference",short:"Webcam / ONNX",x:70,y:82,technology:"OpenCV / ONNX Runtime",input:"User-controlled webcam frames.",output:"Generic model predictions.",summary:"Camera capture and ONNX inference are documented as a separate observation path.",decision:"Do not combine camera predictions with ultrasonic values as sensor fusion."},
    {id:"records",name:"Local event records",short:"Event records",x:90,y:49,technology:"Local application storage",input:"Device and camera events.",output:"Reviewable local records.",summary:"The desktop app stores local event records for review.",decision:"Keep observations locally available in the desktop workflow."}
  ]},
  damage:{caption:"AI DAMAGE CLAIM VERIFICATION / CLAIM TEXT AND IMAGE REVIEW",paths:["M72 160H195M203 160H326M334 160H457M465 160H648","M326 160V254H457"],components:[
    {id:"claim",name:"Claim input",short:"Claim + photos",x:10,y:49,technology:"Python / image files",input:"Claim text and submitted photos.",output:"Inputs for parsing and image review.",summary:"The Python pipeline accepts claim details and vehicle-damage images.",decision:"Keep text and image evidence as identifiable inputs."},
    {id:"parse",name:"Claim parsing",short:"Claim parser",x:30,y:49,technology:"Python",input:"Natural-language claim details.",output:"Structured claim fields.",summary:"Claim text is parsed before comparison with image-analysis results.",decision:"Normalize text into structured fields before rule comparison."},
    {id:"vision",name:"Image analysis",short:"Gemini vision",x:50,y:49,technology:"Gemini 2.5 Flash / Pillow",input:"Submitted vehicle photos.",output:"Structured visual findings.",summary:"Gemini vision analyzes the selected image and returns structured findings.",decision:"Parse model output into fields before deterministic checks."},
    {id:"rules",name:"Rule comparison",short:"Rule checks",x:70,y:49,technology:"Python rules",input:"Claim fields and visual findings.",output:"Supported, contradicted, or insufficient evidence.",summary:"Rule-based logic compares parsed claims with image findings.",decision:"Preserve an insufficient-information outcome."},
    {id:"csv",name:"Structured results",short:"CSV results",x:90,y:49,technology:"Pandas / CSV",input:"Comparison verdicts and evidence fields.",output:"Structured CSV results.",summary:"The documented pipeline writes review results in CSV form.",decision:"Keep outputs structured for further review."}
  ]},
  diwali:{caption:"DIWALI COURTYARD / INTERACTIVE WEB EXPERIENCE",paths:["M72 160H195M203 160H326M334 160H457M465 160H648","M326 160V254H457"],components:[
    {id:"courtyard",name:"Courtyard scene",short:"Three.js scene",x:12,y:49,technology:"Three.js / WebGL",input:"Procedural geometry, materials and light.",output:"Interactive courtyard scene.",summary:"The courtyard is assembled in code rather than imported as a large model.",decision:"Build scene content procedurally to keep assets and interactions together."},
    {id:"controls",name:"Camera and lights",short:"Camera + diyas",x:36,y:49,technology:"Pointer / touch controls",input:"Drag, zoom and object taps.",output:"Camera movement and diya interactions.",summary:"Visitors can rotate and zoom the scene and interact with lights.",decision:"Use direct pointer and touch controls for the main scene interactions."},
    {id:"games",name:"Gate challenges",short:"Four mini-games",x:61,y:49,technology:"JavaScript",input:"Player actions.",output:"Gate progress and celebration state.",summary:"Four mini-games are included in the experience.",decision:"Keep each challenge discrete and store progress in the current browser."},
    {id:"greeting",name:"Greeting studio",short:"Greeting card",x:86,y:49,technology:"Canvas 2D / local download",input:"A visitor-provided name.",output:"Preview and downloadable PNG.",summary:"The browser renders a personalized greeting card locally.",decision:"Render the card in Canvas so visitors can download without an account."}
  ]},
  cryptotrace:{caption:"CRYPTOTRACE / BOUNDED TRANSACTION EXPLORATION",paths:["M72 160H195M203 160H326M334 160H457M465 160H648","M326 160V254H457"],components:[
    {id:"wallet",name:"Wallet input",short:"Address input",x:10,y:49,technology:"React / Vite",input:"Wallet address, chain and trace settings.",output:"A scoped trace request.",summary:"The workspace accepts a source wallet and bounded traversal inputs.",decision:"Bound traversal so investigations have a defined scope."},
    {id:"providers",name:"Provider retrieval",short:"Etherscan / TronScan",x:30,y:49,technology:"Etherscan V2 / TronScan",input:"Validated address and chain.",output:"Public transaction records.",summary:"The backend retrieves configured EVM or TRON provider data.",decision:"Keep provider keys on the backend."},
    {id:"trace",name:"Bounded trace",short:"FastAPI trace",x:50,y:49,technology:"FastAPI / traversal services",input:"Normalized transaction records.",output:"Bounded wallet relationships and evidence.",summary:"The repository documents cycle-safe wallet traversal up to three hops.",decision:"Keep graph relationships grounded in the underlying transaction ledger."},
    {id:"risk",name:"Scores and evidence",short:"Evidence + scores",x:70,y:82,technology:"Risk score / trace confidence",input:"Observed relationships and available context.",output:"Risk score and trace confidence.",summary:"Heuristic risk score and trace confidence are separate signals.",decision:"Label scores as heuristics, not proof or identity confidence."},
    {id:"cases",name:"Cases and exports",short:"SQLite / exports",x:90,y:49,technology:"SQLite / PDF / CSV / JSON",input:"Selected trace and evidence.",output:"Case history and downloadable reports.",summary:"Cases are stored in SQLite and exported in review formats.",decision:"Provide portable case views while retaining evidence context."}
  ]},
  greenovation:{caption:"GREENOVATION / RESUME-DOCUMENTED PROJECT SCOPE",paths:["M72 160H195M203 160H326M334 160H457M465 160H648","M326 160V254H457"],components:[
    {id:"collection",name:"Waste collection",short:"Collection",x:12,y:49,technology:"Arduino prototype",input:"Waste presented for collection.",output:"Collected material for handling.",summary:"The resume records a student-led Arduino waste-collection prototype.",decision:"Describe the project at the scope supported by the resume."},
    {id:"sensors",name:"Sensor inputs",short:"Sensor inputs",x:37,y:49,technology:"Ultrasonic / IR / moisture / rain sensors",input:"Distance and material/environment readings.",output:"Sensor state for the prototype.",summary:"The resume lists ultrasonic, IR, moisture and rain sensors.",decision:"Use only the components listed in the existing project record."},
    {id:"servo",name:"Smart segregation",short:"Servo sorting",x:62,y:49,technology:"Servo motor",input:"Collected material and sensor state.",output:"Candidate separated material.",summary:"A servo is part of the documented smart-segregation prototype.",decision:"Show the intended process without claiming measured accuracy."},
    {id:"team",name:"Team project",short:"Team project",x:87,y:49,technology:"Greenovation 3.0",input:"Student sustainability project work.",output:"Prototype development.",summary:"The project record describes a four-member team led by Keshav.",decision:"Keep project work separate from the Smart Waste Impact Analyzer."}
  ]},
  resilience:{caption:"RESILIENCEIQ / ISRO CHALLENGE CONCEPT",paths:["M72 160H195M203 160H326M334 160H457M465 160H648","M326 160V254H457"],components:[
    {id:"imagery",name:"Satellite imagery",short:"Image input",x:10,y:49,technology:"Satellite imagery",input:"Imagery for a selected response area.",output:"Source image for road extraction.",summary:"Satellite imagery is the input to the challenge concept.",decision:"Show the proposed flow rather than imply an operational service."},
    {id:"segmentation",name:"Road extraction",short:"Segmentation",x:30,y:49,technology:"Image segmentation",input:"Satellite image pixels.",output:"Candidate road regions.",summary:"Segmentation is proposed to identify candidate road regions.",decision:"Separate extraction from later network analysis."},
    {id:"graph",name:"Network analysis",short:"Road graph",x:50,y:49,technology:"Graph-based analysis",input:"Candidate road regions.",output:"Candidate road-network representation.",summary:"Graph analysis organizes extracted roads into a connected network.",decision:"Treat the network as candidate mapping data for review."},
    {id:"routing",name:"Candidate routes",short:"Route planning",x:70,y:49,technology:"Response mapping concept",input:"Road network and response endpoints.",output:"Candidate response routes.",summary:"The team explored routing for disaster-response mapping.",decision:"Keep candidate routes subject to human review."},
    {id:"team",name:"Hackathon team",short:"ResilienceIQ",x:90,y:49,technology:"ISRO Bharatiya Antariksh Hackathon 2026 / Challenge 4",input:"Hackathon challenge scope.",output:"Team submission concept.",summary:"ResilienceIQ participated in Challenge 4 of the ISRO Bharatiya Antariksh Hackathon.",decision:"Separate team leadership from implementation claims."}
  ]}
};
const architectureTabHost=document.querySelector(".architecture-tabs");
architectureTabHost.replaceChildren();
DATA.projects.forEach(project=>{const tab=document.createElement("button");tab.type="button";tab.className="architecture-tab";tab.dataset.architectureTab=project.id;tab.setAttribute("aria-pressed","false");tab.textContent=project.architectureLabel||project.name;architectureTabHost.appendChild(tab);});
const architectureTabs=document.querySelectorAll("[data-architecture-tab]");
const architectureNodes=document.getElementById("architecture-nodes");
const componentList=document.getElementById("architecture-component-list");
const architecturePaths=document.querySelectorAll(".architecture-lines path");
const architectureSvg=document.querySelector(".architecture-lines");
const architectureSvgNS="http://www.w3.org/2000/svg";
const architecturePulses=[];
if(architectureSvg&&!motionReduced){
  const defs=document.createElementNS(architectureSvgNS,"defs"),marker=document.createElementNS(architectureSvgNS,"marker");marker.id="architecture-flow-arrow";marker.setAttribute("viewBox","0 0 8 8");marker.setAttribute("refX","7");marker.setAttribute("refY","4");marker.setAttribute("markerWidth","5");marker.setAttribute("markerHeight","5");marker.setAttribute("orient","auto-start-reverse");const arrow=document.createElementNS(architectureSvgNS,"path");arrow.setAttribute("d","M0 0L8 4L0 8Z");arrow.setAttribute("fill","#13A89A");marker.appendChild(arrow);defs.appendChild(marker);architectureSvg.prepend(defs);
  architecturePaths.forEach((path,index)=>{path.setAttribute("marker-end","url(#architecture-flow-arrow)");const pulse=document.createElementNS(architectureSvgNS,"circle");pulse.setAttribute("r",index===0?"4":"3.2");pulse.setAttribute("class","architecture-flow-pulse");pulse.setAttribute("aria-hidden","true");const travel=document.createElementNS(architectureSvgNS,"animateMotion");travel.setAttribute("path",path.getAttribute("d")||"");travel.setAttribute("dur",index===0?"3.2s":"3.8s");travel.setAttribute("begin",index===0?"0s":"1.1s");travel.setAttribute("repeatCount","indefinite");travel.setAttribute("rotate","auto");pulse.appendChild(travel);architectureSvg.appendChild(pulse);architecturePulses.push({travel,path});});
}
function selectArchitectureComponent(component){
  document.querySelectorAll("[data-architecture-component]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.architectureComponent===component.id)));
  document.getElementById("architecture-component-title").textContent=component.name;
  document.getElementById("architecture-summary").textContent=component.summary;
  document.getElementById("architecture-input").textContent=component.input;
  document.getElementById("architecture-output").textContent=component.output;
  document.getElementById("architecture-technology").textContent=component.technology;
  document.getElementById("architecture-decision").textContent=component.decision;
}
function renderArchitecture(key){
  const model=architectureData[key];if(!model)return;
  const shell=document.querySelector(".architecture-shell"),detail=document.querySelector(".architecture-detail");if(shell){shell.classList.add("is-switching");window.setTimeout(()=>shell.classList.remove("is-switching"),190);}architecturePaths.forEach((path,index)=>{const d=model.paths[index]||"";path.setAttribute("d",d);const pulse=architecturePulses[index];if(pulse)pulse.travel.setAttribute("path",d);});
  architectureTabs.forEach(tab=>{const active=tab.dataset.architectureTab===key;tab.classList.toggle("is-active",active);tab.setAttribute("aria-pressed",String(active));});
  document.getElementById("architecture-map-caption").textContent=model.caption;document.getElementById("architecture-map").setAttribute("aria-label",model.caption);architectureNodes.replaceChildren();componentList.replaceChildren();
  model.components.forEach((component,index)=>{const node=document.createElement("button");node.type="button";node.className="architecture-node";node.style.setProperty("--node-x",component.x+"%");node.style.setProperty("--node-y",component.y+"%");node.dataset.architectureComponent=component.id;node.setAttribute("aria-pressed",String(index===0));node.setAttribute("aria-label",component.name+". Select for details.");const number=document.createElement("small");number.textContent=String(index+1).padStart(2,"0");const label=document.createElement("strong");label.textContent=component.short;node.append(number,label);node.addEventListener("click",()=>selectArchitectureComponent(component));architectureNodes.appendChild(node);const item=document.createElement("button");item.type="button";item.className="component-list-button";item.textContent=component.name;item.dataset.architectureComponent=component.id;item.setAttribute("aria-pressed",String(index===0));item.addEventListener("click",()=>selectArchitectureComponent(component));componentList.appendChild(item);});
  selectArchitectureComponent(model.components[0]);if(detail){detail.classList.add("is-switching");requestAnimationFrame(()=>requestAnimationFrame(()=>detail.classList.remove("is-switching")));}
}
architectureTabs.forEach(tab=>tab.addEventListener("click",()=>renderArchitecture(tab.dataset.architectureTab)));
renderArchitecture("careeros");
let architectureFlowActive=false,architectureFlowTimer=0,architectureFlowFlashTimer=0,architectureFlowIndex=0;
function stopArchitectureFlow(){window.clearTimeout(architectureFlowTimer);window.clearTimeout(architectureFlowFlashTimer);architectureFlowTimer=architectureFlowFlashTimer=0;architectureNodes.querySelectorAll(".is-flow-active").forEach(node=>node.classList.remove("is-flow-active"));if(architectureSvg&&typeof architectureSvg.pauseAnimations==="function")architectureSvg.pauseAnimations();}
function advanceArchitectureFlow(){if(!architectureFlowActive||motionReduced)return;const nodes=[...architectureNodes.querySelectorAll(".architecture-node")];if(!nodes.length)return;nodes.forEach(node=>node.classList.remove("is-flow-active"));const active=nodes[architectureFlowIndex%nodes.length];architectureFlowIndex++;active.classList.add("is-flow-active");architectureFlowFlashTimer=window.setTimeout(()=>active.classList.remove("is-flow-active"),530);architectureFlowTimer=window.setTimeout(advanceArchitectureFlow,820);}
if(!motionReduced&&"IntersectionObserver" in window){const architectureFlowObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{architectureFlowActive=entry.isIntersecting;if(architectureFlowActive){if(architectureSvg&&typeof architectureSvg.unpauseAnimations==="function")architectureSvg.unpauseAnimations();if(!architectureFlowTimer)advanceArchitectureFlow();}else stopArchitectureFlow();}),{threshold:.08});architectureFlowObserver.observe(document.querySelector(".architecture-shell"));}
document.querySelectorAll("[data-architecture-preview]").forEach(link=>link.addEventListener("click",()=>renderArchitecture(link.dataset.architecturePreview)));

// Project filters and screenshot switching.
const projectFilters=document.querySelectorAll("[data-project-filter]");
const projectCards=document.querySelectorAll("[data-project-category]");
projectFilters.forEach(filter=>filter.addEventListener("click",()=>{
  const category=filter.dataset.projectFilter;
  projectFilters.forEach(button=>{const active=button===filter;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active));});
  projectCards.forEach(card=>{
    const shouldHide=category!=="all"&&!card.dataset.projectCategory.split(/\s+/).includes(category);
    card.hidden=shouldHide;
    if(!shouldHide&&!motionReduced){card.classList.remove("filter-item-enter");requestAnimationFrame(()=>card.classList.add("filter-item-enter"));window.setTimeout(()=>card.classList.remove("filter-item-enter"),240);}
  });
  updateCarouselControls();
}));
// Featured carousel: native horizontal scroll for touch, pointer drag for mouse, and buttons/keys for keyboard users.
const carouselStatus=document.getElementById("carousel-status");
const carouselSteps=[...document.querySelectorAll("[data-carousel-step]")];
function updateCarouselControls(){
  const max=projectRail.scrollWidth-projectRail.clientWidth;
  carouselSteps.forEach(button=>{const direction=Number(button.dataset.carouselStep);button.disabled=direction<0?projectRail.scrollLeft<=2:projectRail.scrollLeft>=max-2;});
}
carouselSteps.forEach(button=>button.addEventListener("click",()=>{
  const card=projectRail.querySelector(".project-rail-card");
  const gap=parseFloat(getComputedStyle(projectRail).columnGap)||12;
  projectRail.scrollBy({left:Number(button.dataset.carouselStep)*(card.getBoundingClientRect().width+gap),behavior:motionReduced?"auto":"smooth"});
}));
let carouselScrollFrame=0;
projectRail.addEventListener("scroll",()=>{if(!carouselScrollFrame)carouselScrollFrame=requestAnimationFrame(()=>{carouselScrollFrame=0;updateCarouselControls();});},{passive:true});
projectRail.addEventListener("keydown",event=>{
  if(event.target!==projectRail)return;
  if(event.key==="ArrowRight"||event.key==="ArrowLeft"){event.preventDefault();projectRail.scrollBy({left:(event.key==="ArrowRight"?1:-1)*Math.max(220,projectRail.clientWidth*.68),behavior:motionReduced?"auto":"smooth"});}
});
let dragState=null,suppressRailClickUntil=0;
projectRail.addEventListener("pointerdown",event=>{
  if(event.pointerType!=="mouse"||event.button!==0||event.target.closest("a,button,input,textarea,select,[role=button]"))return;
  dragState={id:event.pointerId,startX:event.clientX,startScroll:projectRail.scrollLeft,moved:false};projectRail.setPointerCapture(event.pointerId);
});
projectRail.addEventListener("pointermove",event=>{
  if(!dragState||dragState.id!==event.pointerId)return;
  const dx=event.clientX-dragState.startX;if(Math.abs(dx)>5)dragState.moved=true;
  if(dragState.moved){projectRail.classList.add("is-dragging");projectRail.scrollLeft=dragState.startScroll-dx;}
});
function endRailDrag(event){
  if(!dragState||dragState.id!==event.pointerId)return;
  if(dragState.moved)suppressRailClickUntil=performance.now()+350;
  if(projectRail.hasPointerCapture(event.pointerId))projectRail.releasePointerCapture(event.pointerId);
  dragState=null;projectRail.classList.remove("is-dragging");
}
projectRail.addEventListener("pointerup",endRailDrag);projectRail.addEventListener("pointercancel",endRailDrag);
projectRail.addEventListener("click",event=>{if(performance.now()<suppressRailClickUntil){event.preventDefault();event.stopPropagation();}},true);
updateCarouselControls();
window.addEventListener("resize",updateCarouselControls,{passive:true});
async function copyCaseStudyLink(button){
  const url=new URL(button.dataset.copyUrl,window.location.href);
  const original=button.textContent,originalLabel=button.getAttribute("aria-label");
  button.textContent="Copying?";button.setAttribute("aria-label","Copying project link");carouselStatus.textContent="Copying project link.";
  let copied=false;
  try{
    if(navigator.clipboard&&window.isSecureContext){
      copied=await Promise.race([navigator.clipboard.writeText(url.href).then(()=>true).catch(()=>false),new Promise(resolve=>window.setTimeout(()=>resolve(false),700))]);
    }
  }catch(error){}
  if(!copied){
    const field=document.createElement("textarea");field.value=url.href;field.setAttribute("readonly","");field.style.position="fixed";field.style.opacity="0";document.body.appendChild(field);field.focus();field.select();
    try{copied=document.execCommand("copy");}catch(error){}field.remove();
  }
  button.textContent=copied?"Copied":"Copy failed";button.setAttribute("aria-label",copied?"Project link copied":originalLabel);
  carouselStatus.textContent=copied?"Project link copied to clipboard.":"Copy failed. Open the project link to access its address.";
  window.clearTimeout(button._copyResetTimer);
  button._copyResetTimer=window.setTimeout(()=>{button.textContent=original;button.setAttribute("aria-label",originalLabel);},1800);
}
document.querySelectorAll("[data-copy-url]").forEach(button=>button.addEventListener("click",()=>copyCaseStudyLink(button)));

document.querySelectorAll("img").forEach(image=>{
  if(image.complete&&image.naturalWidth){image.classList.add("is-image-ready");return;}
  image.classList.add("is-image-loading");
  image.addEventListener("load",()=>{image.classList.remove("is-image-loading");image.classList.add("is-image-ready");},{once:true});
});

// Optional, short intro. Content remains available in reduced-motion mode.
const door=document.getElementById("door-intro");
const doorSkip=door.querySelector(".door-skip");
const reduceMotion=motionReduced;
let doorTimer;
function finishDoor(){if(door.hidden)return;window.clearTimeout(doorTimer);door.classList.add("door-finished");try{sessionStorage.setItem("kj-door-seen","1");}catch(error){}window.setTimeout(()=>{door.hidden=true;},170);}
let alreadySeen=false;try{alreadySeen=sessionStorage.getItem("kj-door-seen")==="1";}catch(error){}
if(!reduceMotion&&!alreadySeen){door.hidden=false;requestAnimationFrame(()=>door.classList.add("door-opening"));doorTimer=window.setTimeout(finishDoor,470);}
doorSkip.addEventListener("click",()=>{finishDoor();document.getElementById("main-content").focus();});

// Formspree endpoint is public configuration, not a secret. Keep the recipient/account credentials out of frontend code.
const contactForm=document.getElementById("contact-form");
const contactStatus=document.getElementById("form-status");
const submitButton=contactForm.querySelector(".form-submit");
const submitLabel=submitButton.querySelector(".form-submit-label");
const configuredFormEndpoint=contactForm.action;
const contactFields=[
  {input:document.getElementById("cf-name"),error:document.getElementById("cf-name-error"),message:value=>value.length<2?"Enter your name (at least 2 characters).":""},
  {input:document.getElementById("cf-email"),error:document.getElementById("cf-email-error"),message:value=>!value?"Enter your email address.":/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)?"":"Enter a valid email address."},

  {input:document.getElementById("cf-msg"),error:document.getElementById("cf-msg-error"),message:value=>value.length<10?"Add a message of at least 10 characters.":""}
];
function setContactFieldError(field,message){field.error.textContent=message;field.error.hidden=!message;field.input.setAttribute("aria-invalid",String(Boolean(message)));}
function setContactStatus(message,state){contactStatus.textContent=message;contactStatus.hidden=!message;contactStatus.dataset.state=state||"";}
contactFields.forEach(field=>field.input.addEventListener("input",()=>{if(field.input.getAttribute("aria-invalid")==="true")setContactFieldError(field,field.message(field.input.value.trim()));}));
contactForm.addEventListener("submit",async event=>{
  event.preventDefault();if(submitButton.disabled)return;
  const invalid=[];contactFields.forEach(field=>{const error=field.message(field.input.value.trim());setContactFieldError(field,error);if(error)invalid.push(field.input);});
  if(invalid.length){setContactStatus("Please fix the highlighted fields and try again.","error");invalid[0].focus();return;}
  if(contactForm.elements._gotcha.value){setContactStatus("This submission could not be accepted.","error");return;}
  if(!/^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(configuredFormEndpoint)){setContactStatus("The message service is unavailable. Please email directly or try again later.","error");return;}
  submitButton.disabled=true;submitButton.setAttribute("aria-busy","true");submitLabel.textContent="Sending...";setContactStatus("Sending your message...","pending");
  const controller=new AbortController(),timeout=window.setTimeout(()=>controller.abort(),15000);
  try{
    const response=await fetch(configuredFormEndpoint,{method:"POST",body:new FormData(contactForm),headers:{Accept:"application/json"},signal:controller.signal});
    let payload={};try{payload=await response.json();}catch(error){}
    if(!response.ok){const detail=payload.errors?.map(item=>item.message).filter(Boolean).join(" ");throw new Error(detail||"The form service did not accept this message. Please try again or email directly.");}
    contactForm.reset();contactFields.forEach(field=>setContactFieldError(field,""));setContactStatus("Thanks. Formspree confirmed that your message was submitted.","success");
  }catch(error){const message=error.name==="AbortError"?"The request timed out. Please try again or email directly.":error.message||"The message could not be sent. Please try again or email directly.";setContactStatus(message,"error");}
  finally{window.clearTimeout(timeout);submitButton.disabled=false;submitButton.removeAttribute("aria-busy");submitLabel.textContent="Send message";}
});

const copyEmailButton=document.getElementById("copy-email");
const copyEmailStatus=document.getElementById("copy-email-status");
copyEmailButton.addEventListener("click",async()=>{const value=copyEmailButton.dataset.copyEmail;try{let nativeCopy=false;if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(value);nativeCopy=true;}catch(error){}}if(!nativeCopy){const field=document.createElement("textarea");field.value=value;field.setAttribute("readonly","");field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();const copied=document.execCommand("copy");field.remove();if(!copied)throw new Error("Copy is unavailable");}copyEmailStatus.textContent="Email copied.";}catch(error){copyEmailStatus.textContent="Copy unavailable. Use kesujora01@gmail.com.";}window.clearTimeout(copyEmailButton._copyResetTimer);copyEmailButton._copyResetTimer=window.setTimeout(()=>{copyEmailStatus.textContent="";},2400);});


const yearNode=document.getElementById("current-year");if(yearNode)yearNode.textContent=String(new Date().getFullYear());


// Per-card pointer light: mouse only, RAF-throttled, and never intercepts pointer or text events.
const pointerSurfaceSelector=".project-rail-card,.skill-domain,.timeline-entry,.learning-log li,.academic-milestone,.architecture-detail,.credential-summary";
document.querySelectorAll(pointerSurfaceSelector).forEach(card=>card.classList.add("cursor-surface"));
if(!motionReduced&&window.matchMedia("(hover:hover) and (pointer:fine)").matches){let pointerFrame=0,pointerTarget=null,lastPointer=null;const clearPointerSurface=element=>{if(!element)return;element.classList.remove("has-pointer-light");element.style.removeProperty("--pointer-light-x");element.style.removeProperty("--pointer-light-y");};document.addEventListener("pointermove",event=>{if(event.pointerType!=="mouse")return;const card=event.target.closest(pointerSurfaceSelector);if(!card){if(pointerTarget){clearPointerSurface(pointerTarget);pointerTarget=null;}return;}if(pointerTarget&&pointerTarget!==card)clearPointerSurface(pointerTarget);pointerTarget=card;lastPointer={card,x:event.clientX,y:event.clientY};if(pointerFrame)return;pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;if(!lastPointer)return;const rect=lastPointer.card.getBoundingClientRect();lastPointer.card.style.setProperty("--pointer-light-x",Math.max(0,Math.min(100,(lastPointer.x-rect.left)/rect.width*100))+"%");lastPointer.card.style.setProperty("--pointer-light-y",Math.max(0,Math.min(100,(lastPointer.y-rect.top)/rect.height*100))+"%");lastPointer.card.classList.add("has-pointer-light");});},{passive:true});document.addEventListener("pointerout",event=>{const from=event.target.closest(pointerSurfaceSelector),to=event.relatedTarget instanceof Element?event.relatedTarget.closest(pointerSurfaceSelector):null;if(from&&from!==to)clearPointerSurface(from);if(pointerTarget&&pointerTarget===from&&from!==to)pointerTarget=null;},{passive:true});document.addEventListener("pointerdown",event=>{if(event.pointerType==="touch"&&pointerTarget){clearPointerSurface(pointerTarget);pointerTarget=null;}},{passive:true});window.addEventListener("pagehide",()=>{if(pointerFrame)cancelAnimationFrame(pointerFrame);if(pointerTarget)clearPointerSurface(pointerTarget);},{once:true});}


// Lightweight pointer tilt for the pre-rendered orbital glass sculpture.
const heroSculptureStage=document.querySelector(".hero-sculpture-stage");
const heroFinePointer=window.matchMedia("(hover: hover) and (pointer: fine)");
if(heroSculptureStage&&!motionReduced&&heroFinePointer.matches){
  heroSculptureStage.addEventListener("pointermove",event=>{const rect=heroSculptureStage.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;heroSculptureStage.style.setProperty("--hero-tilt-x",`${-y*3}deg`);heroSculptureStage.style.setProperty("--hero-tilt-y",`${x*4}deg`);heroSculptureStage.style.setProperty("--hero-shift-x",`${x*4}px`);heroSculptureStage.style.setProperty("--hero-shift-y",`${y*3}px`);},{passive:true});
  heroSculptureStage.addEventListener("pointerleave",()=>{heroSculptureStage.style.removeProperty("--hero-tilt-x");heroSculptureStage.style.removeProperty("--hero-tilt-y");heroSculptureStage.style.removeProperty("--hero-shift-x");heroSculptureStage.style.removeProperty("--hero-shift-y");},{passive:true});
}
