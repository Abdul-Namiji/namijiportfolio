/* ============ EDIT YOUR CONTENT HERE ============ */
const C= {
    name:"Abdoul Nermiejee", title:"Web Developer · Software Developer",
    role2:"Founder & CEO, SAFWA Technology & Digital Holdings", location:"Kaduna State, Nigeria",
    photo:"assets/abdoul-profile.jpg",
    headline:"Building ideas into digital experiences.",
    intro:"I am a developer and technology enthusiast passionate about building digital solutions that address real-world problems. My goal is to transform ideas into practical, meaningful digital experiences.",
    about:[ "I am working toward becoming a software developer and solution creator: someone who doesn’t simply write code, but identifies problems, thinks critically about possible solutions and builds technology that serves a real purpose.", "My journey into technology began during my 100-level university days, driven by a belief that software could solve many real-world problems.", "That curiosity led me into web development, where I began learning, experimenting, designing, and building practical digital solutions."],
    strengths:["Problem-solving and analytical thinking","Curiosity about unfamiliar technologies","Persistence with technical challenges","Practical, project-driven learning","Creativity in turning ideas into products","Learning from mistakes"],
    goals:"Today, I\’m focused on creating accessible, innovative, and impactful technology, growing my expertise in software development and emerging technologies, and turning ideas into useful products through SAFWA Technology & Digital Holdings.",
    skills: {
        Frontend:["HTML","CSS","JavaScript"],Backend:["Node.js","Express.js"],"Mobile development":["TypeScript","React","React Native","Expo"],
        Database:["PostgreSQL"],Tools:["Git & GitHub","Browser developer tools","Code editors"],"Also working with":["Python","Java","Microsoft Excel","R (data analysis)"],
        "Currently learning":["Artificial intelligence","Machine learning","Robotics","Mobile application development","Software architecture & system design"]
    }
    ,
    projects:[  {id:"el-jameel",title:"EL-JAMEEL",summary:"An e-commerce website developed for an assorted textiles business.", tech:["HTML","CSS","JavaScript","Node.js","Express.js","PostgreSQL","REST API"],role:"Web Developer / Full-Stack Developer",status:"Developed, live demo available", demo:"https://eljameel.onrender.com",repo:"https://github.com/Abdul-Namiji/eljameel",cover: "assets/el-jameel-cover.webp", problem:"An assorted textiles business needed an online presence and a digital storefront where customers could explore products and interact with the business online.", solution:"A full-stack e-commerce website covering product browsing, category organisation, online shopping, customer interactions and administrative product management. I designed and developed it, integrating the frontend with the backend.", process:"", challenges:["Limited funding and resources.","Building and integrating a complete e-commerce system: frontend, backend, database, authentication, product management and customer functionality."], features:["Product catalogue and listings","Category-based browsing and product search","Customer registration with email verification","Login, account management and password reset","Shopping cart and favourites","Order-related functionality","Admin product management and image uploads","Product view tracking and analytics","Responsive interface for different screen sizes"], learned:["PostgreSQL database design and integration","Connecting frontend interfaces to backend APIs","Backend development with Node.js and Express","Authentication and session management","Structuring an e-commerce application","Debugging and integrating the parts of a software project"],shots:["assets/el-jameel-homepage.webp", "assets/el-jameel-products.webp", "assets/el-jameel-admin.webp","assets/el-jameel-cart.webp"]},
                {id:"safwa-locator",title:"SAFWA LOCATOR",summary:"A personal safety and location-sharing mobile application, under active development.", tech:["React Native","Expo","TypeScript","JavaScript","Node.js","Express.js","PostgreSQL","REST API","Location & device integrations"],role:"Founder, Product Developer, Software Developer and Project Creator",status:"Under active development", demo:"",repo:"",demoNote:"Demo: not available yet",repoNote:"Repository: not publicly hosted yet",cover:"assets/safwa-locator-cover.webp", problem:"Technology can help people stay connected, informed and safer in everyday situations. SAFWA LOCATOR is being developed to help people improve personal safety and stay connected with trusted individuals.", solution:"An app that makes it easier to share location with trusted people, coordinate within groups and reach safety features such as SOS when needed. I started the concept and work on its frontend, backend, architecture and integration.", process:"", challenges:["Funding and access to development resources","Device permissions and location-service integration","Backend and frontend connectivity","Authentication and session reliability","Building dependable location sharing","Earning user trust and handling safety-related functionality responsibly"], featNote:"Developed or in active development; backend integration, permissions, testing and reliability work are ongoing.", features:["User authentication and login","Main application interface and user dashboard","SOS emergency feature","Group creation and group functionality","Group location sharing","Location-related backend integration"], learned:["TypeScript, React and React Native","Expo application development","Mobile application architecture","Backend integration and API communication","Authentication implementation","Location-based application development","Debugging across mobile and backend environments"],shots: ["assets/safwa-locator-login.webp","assets/safwa-locator-dashboard.webp","assets/safwa-locator-groups.webp","assets/safwa-locator-sos.webp"]},
                {id:"safwa-tech-website",title:"Safwa Tech - Official website",summary:"The official website of SAFWA Technology & Digital Holdings, built to establish the company's digital presence and introduce its mission, vision, values, projects, and technology-driven solutions. Designed with a modern interface, responsive layouts, interactive animations, and a distinctive brand identity.", tech:["HTML","CSS","JavaScript"],role:"CEO, Founder, Web Developer",status:"Developed, live demo available", demo:"https://safwatech.vercel.app",repo:"https://github.com/Abdul-Namiji/safwatech",cover: "assets/safwa-website-homepage.jpg", problem:"SAFWA needed a professional digital presence where visitors could learn about the company, understand its direction, explore its initiatives, and connect with the organization. Without a dedicated website, presenting the company's identity, vision, and capabilities through a centralized platform was limited.", solution:"Designed and developed a responsive company website with a clear visual identity, structured content, interactive navigation, animated elements, and dedicated sections introducing SAFWA, its mission, vision, values, projects, and services.", process:"", challenges:["Limited funding and resources."], features:["Responsive desktop and mobile layouts","Custom SAFWA branding and visual identity","Animated hero section with interactive background effects","Navigation menu and smooth section exploration","Company overview, mission, and vision","Core values presentation","Services and solutions showcase","Contact and collaboration calls-to-action","Light and dark theme toggle","Responsive UI and interactive animations"], /*learned:["","","","","",""],*/shots:["assets/safwa-website-homepage.webp", "assets/safwa-website-projects.webp", "assets/safwa-website-about.webp"]},    
            ],
    journey:[ {t:"Began exploring software development as a Computer Science student"}, {t:"Started with web development as an entry point"}, {t:"Developed EL-JAMEEL, an e-commerce website project"}, {t:"Initiated SAFWA LOCATOR, a mobile app for personal safety and location sharing"}, {t:"Founded SAFWA Technology & Digital Holdings"}, {t:"Progressing from learning individual technologies to building larger, integrated projects"}, {t:"Exploring data analysis, mobile development and emerging technologies"} ],
    exploring:["Artificial intelligence","Machine learning","Robotics","Automation","Software architecture","Mobile application development","Data analysis","Technology innovation"],
    contact: {
        email:"abdulahnamiji1279@gmail.com",endpoint:"",whatsapp:"https://wa.me/2349066885666",whatsappLabel:"+234 906 688 5666",github:"https://github.com/Abdul-Namiji",linkedin:"https://www.linkedin.com/in/abdullah-abdussalam-muhammad-665010449",other:[{label:"Facebook",url:"https://www.facebook.com/profile.php?id+61553254146211"},{label:"Instagram",url:"https://www.instagram.com/abdoul_nermiejee"},{label:"X",url:"https://x.com/AbdoulNermiejee"},{label:"Tiktok",url:"https://tiktok.com/@abdoulnermiejee"}]
    }
}
;
/* ================================================= */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ph=(v,l)=>v?esc(v):`<span class="ph">[${esc(l)}]</span>`;
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const NAV=[["home","Home"],["about","About"],["skills","Skills"],["projects","Projects"],["journey","Journey"],["contact","Contact"]];
$("#links").innerHTML=NAV.map(([id,l],i)=>`<li><a href="#${id}" style="--i:${i}">${l}</a></li>`).join("");
$("#logo").innerHTML=(C.photo?`<img src="${esc(C.photo)}" alt="" width="32" height="32">`:"")+esc(C.name);
const TITLE=`${C.name} — Developer & Technology Creator`;document.title=TITLE;
const ct=C.contact,arrow='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const mk=(u,l,ext=1)=>u?`<a class="lk" href="${esc(u)}"${ext?` target="_blank" rel="noopener noreferrer"`:""}>${l}</a>`:"";
const words=C.headline.split(" ").map((w,i)=>`<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
const techTags=t=>t.length?t.map(x=>`<span class="tag">${esc(x)}</span>`).join(""):`<span class="tag e">[add technologies]</span>`;
const card=(p,i)=>`<article class="card rv" style="--d:${i}">
<div class="cov">${p.cover?`<img src="${esc(p.cover)}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async">`:`<i aria-hidden="true">${esc(p.title.split(/[\s-]/).map(w=>w[0]).join("").slice(0,3))}</i>`}</div>
<div class="cb"><h3><a class="stretch" href="#case-${p.id}">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p>
<div class="meta"><span>Role: ${ph(p.role,"add role")}</span><span>Status: ${ph(p.status,"add status")}</span></div>
<div class="tags">${techTags(p.tech)}</div>
<div class="links"><a class="lk" href="#case-${p.id}">Read case study</a>${p.demo?`<a class="lk" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Live demo</a>`:""}${p.repo?`<a class="lk" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">Repository</a>`:""}</div></div></article>`;
$(".home").innerHTML=`
<section id="home"><canvas id="mesh" aria-hidden="true"></canvas>
<div id="hero" class="${C.photo?"hasp":""}"><div class="grid"></div>
<div class="orb" aria-hidden="true"><i class="r r2"></i><i class="r r1"></i><i class="core">${C.photo?`<img src="${esc(C.photo)}" alt="Portrait of ${esc(C.name)}" decoding="async">`:""}</i><span class="gl g1">Web</span><span class="gl g2">Mobile</span></div>
<div class="wrap hero-in"><p class="hi">${esc(C.name)} · ${esc(C.title)}<small style="display:block;opacity:.8;font-size:.9rem;margin-top:.15rem">${esc(C.role2)}</small></p><h1 aria-label="${esc(C.headline)}"><span aria-hidden="true">${words}</span></h1>
<div class="hb"><p class="sub">${esc(C.intro)}</p><div class="cta"><a class="btn p" data-mag href="#projects">Explore projects ${arrow}</a><a class="btn" data-mag href="#contact">Get in touch</a></div></div></div>
<div class="wrap hf"><span>Selected work</span>${C.projects.map(p=>`<a href="#case-${p.id}">${esc(p.title)}</a>`).join("")}<a class="dn" href="#about" aria-label="Scroll to About"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></a></div></div></section>
<section id="about"><div class="wrap ab"><h2 class="rv">About me</h2><p class="big rv">${esc(C.about[0])}</p>
<div class="col rv">${C.about.slice(1).map(p=>`<p>${esc(p)}</p>`).join("")}<h3 style="font-size:1.25rem;margin:1.8rem 0 .7rem;color:var(--text)">What I bring to a project</h3><div class="tags">${C.strengths.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div><h3 style="font-size:1.25rem;margin:1.8rem 0 .7rem;color:var(--text)">Where I’m heading</h3><p>${esc(C.goals)}</p></div>
<aside class="plate rv"><b>Based in</b><p>${esc(C.location)}</p><b style="margin-top:1rem">Founder &amp; CEO</b><p>SAFWA Technology &amp; Digital Holdings</p></aside></div></section>
<section id="skills"><div class="wrap"><h2 class="rv">Skills & technologies</h2><p class="lead rv">Only technologies I have confirmed appear here, with no percentages.</p>
<div class="sk">${Object.entries(C.skills).map(([k,v],i)=>`<div class="cat rv" style="--d:${i}"><h3>${esc(k)}</h3><div class="tags">${v.length?v.map(t=>`<span class="tag">${esc(t)}</span>`).join(""):`<span class="tag e">[add a skill]</span>`}</div></div>`).join("")}</div></div></section>
<section id="projects"><div class="wrap"><h2 class="rv">Projects</h2><p class="lead rv">Independent work, client builds and experiments. Open a project for its case study.</p>
<div class="pj">${C.projects.map(card).join("")}<div class="card more rv"><p>More projects will be added here.</p></div></div></div></section>
<section id="journey"><div class="wrap"><div class="jr"><div><h2 class="rv">Development journey</h2><p class="lead rv">Real projects, problems solved and lessons learned.</p></div>
<div class="tl">${C.journey.map((j,i)=>`<div class="rv" style="--d:${i}"><h3>${esc(j.t)}</h3>${j.d?`<p>${esc(j.d)}</p>`:""}</div>`).join("")}</div></div>
<div class="ex" id="exploring"><h2 class="rv" style="font-size:clamp(1.5rem,4vw,2.4rem)">Currently exploring</h2><p class="lead rv">Learning interests, not skills I have mastered.</p>
<ul>${C.exploring.map((e,i)=>`<li class="rv" style="--d:${i}">${esc(e)}</li>`).join("")}</ul></div></div></section>
<section id="contact"><div class="wrap"><div class="ct"><div><h2 class="rv">Let’s build something.</h2><p class="lead rv">Open to collaboration and project enquiries. Based in ${esc(C.location)}.</p><div class="cl rv">${mk(ct.email&&"mailto:"+ct.email,"Email · "+esc(ct.email),0)}${mk(ct.whatsapp,"WhatsApp · "+esc(ct.whatsappLabel||""))}${mk(ct.github,"GitHub")}${mk(ct.linkedin,"LinkedIn")}${ct.other.map(o=>mk(o.url,esc(o.label))).join("")}</div></div>
<form id="form" class="rv" novalidate><label>Name<input name="n" required autocomplete="name"></label><label>Email<input name="e" type="email" required autocomplete="email"></label><label>Message<textarea name="m" rows="5" required></textarea></label>
<button class="btn p" id="send" type="submit">Send message</button><p id="fs" role="status" aria-live="polite"></p></form></div></div></section>`;
document.querySelector("main").insertAdjacentHTML("beforeend",`<div id="case"><div class="wrap"></div></div>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(C.name)} · ${esc(C.location)}</span><a href="#home">Back to top</a></div></footer>`);

$("#form").addEventListener("submit",async e=>{e.preventDefault();const f=e.target,s=$("#fs"),b=$("#send"),set=(t,c)=>{s.textContent=t;s.className=c||""};
 if(!f.checkValidity()){f.reportValidity();set("Please fill in your name, a valid email and a message.","err");return}
 const d={name:f.elements.n.value.trim(),email:f.elements.e.value.trim(),message:f.elements.m.value.trim()};
 if(ct.endpoint){b.disabled=true;set("Sending…");
  try{const r=await fetch(ct.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)});
   if(!r.ok)throw 0;set("Message sent. Thank you.","ok");f.reset()}catch(_){set("Sending failed. Please try again or use another contact link.","err")}b.disabled=false;return}
 if(ct.email){location.href=`mailto:${ct.email}?subject=${encodeURIComponent("Portfolio message from "+d.name)}&body=${encodeURIComponent(d.message+"\n\nReply to: "+d.email)}`;set("Your email app should open. Nothing is sent until you send it there.");return}
 set("Sending isn’t set up yet. The site owner needs to add an email address or a form service endpoint.","err")});

/* ---------- case study ---------- */
function showCase(p){
 const li=a=>`<ul>${a.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`;
 const blk=(h,v)=>v&&v.length?`<div class="cs rv"><h3>${h}</h3>${Array.isArray(v)?li(v):`<p>${esc(v)}</p>`}</div>`:"";
 $("#case .wrap").innerHTML=`<a class="back" href="#projects">← All projects</a><h1 tabindex="-1">${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p>
 <div class="meta" style="margin-top:1.2rem"><span>Role: ${esc(p.role)}</span><span>Status: ${esc(p.status)}</span></div>
 <div class="links" style="margin-top:1rem">${p.demo?`<a class="lk" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Live demo</a>`:p.demoNote?`<span class="lk off">${esc(p.demoNote)}</span>`:""}${p.repo?`<a class="lk" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">Repository</a>`:p.repoNote?`<span class="lk off">${esc(p.repoNote)}</span>`:""}</div>
 ${blk("The problem",p.problem)}${blk("My solution",p.solution)}${blk("Design process",p.process)}
 <div class="cs rv"><h3>Technologies used</h3><div class="tags">${techTags(p.tech)}</div></div>${blk("Challenges",p.challenges)}
 <div class="cs rv"><h3>Features</h3>${p.featNote?`<p style="color:var(--mut);margin-bottom:.6rem">${esc(p.featNote)}</p>`:""}${li(p.features)}</div>${blk("What I learned",p.learned)}
 <div class="cs rv" style="max-width:none"><h3>Screenshots</h3><div class="shots">${(p.shots.length?p.shots:["",""]).map(s=>`<div class="shot">${s?`<img src="${esc(s)}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async">`:`<span class="ph">[add screenshot]</span>`}</div>`).join("")}</div></div>`;
 document.title=`${p.title} — ${C.name}`;}

/* ---------- router + page transition ---------- */
function route(first){
 const h=decodeURIComponent(location.hash.slice(1)),p=h.startsWith("case-")&&C.projects.find(x=>"case-"+x.id===h);
 const apply=()=>{document.body.classList.toggle("case-on",!!p);
  if(p){showCase(p);scrollTo({top:0,behavior:"instant"});$("#case h1").focus({preventScroll:true})}
  else{document.title=TITLE;const t=h&&document.getElementById(h);t?t.scrollIntoView():scrollTo({top:0,behavior:"instant"})}
  reveal();navState()};
 const was=document.body.classList.contains("case-on");
 if(!first&&!!p!==was&&!reduce){const w=$("#wipe");w.classList.remove("go");void w.offsetWidth;w.classList.add("go");setTimeout(apply,300)}else apply();
 closeMenu()}
addEventListener("hashchange",()=>route(false));

/* ---------- reveal + nav state ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
function reveal(){$$(".rv:not(.in)").forEach(el=>reduce?el.classList.add("in"):io.observe(el))}
let cur="home";
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=e.target.id;navState()}}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section").forEach(s=>so.observe(s));
function navState(){const on=document.body.classList.contains("case-on")?"projects":cur;$$("#links a").forEach(a=>{const y=a.hash==="#"+on;a.classList.toggle("on",y);y?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})}

/* ---------- theme ---------- */
const root=document.documentElement,mq=matchMedia("(prefers-color-scheme:dark)");
const store=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
function paint(t){const e=t||(mq.matches?"dark":"light");root.dataset.theme=e;document.body.dataset.eff=e;
 $("meta[name=theme-color]").content=e==="dark"?"#040b1c":"#f4f8ff";$("#theme").setAttribute("aria-label",e==="dark"?"Switch to light mode":"Switch to dark mode")}
paint(store("theme"));
$("#theme").onclick=()=>{const n=root.dataset.theme==="dark"?"light":"dark";paint(n);store("theme",n)};
mq.addEventListener("change",()=>{if(!store("theme"))paint(null)});

/* ---------- mobile menu ---------- */
const nav=$("#nav"),mb=$("#menu");
function closeMenu(){nav.classList.remove("open");document.body.classList.remove("lock");mb.setAttribute("aria-expanded","false");mb.setAttribute("aria-label","Open menu")}
mb.onclick=()=>{const o=nav.classList.toggle("open");document.body.classList.toggle("lock",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu")};
nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
matchMedia("(min-width:821px)").addEventListener("change",closeMenu);

/* ---------- micro: magnetic buttons + hero parallax (fine pointers only) ---------- */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduce){
 const hero=$("#hero"),orb=$(".orb");let raf=0,px=0,py=0;
 hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*-26;py=((e.clientY-r.top)/r.height-.5)*-26;
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;orb.style.setProperty("--px",px+"px");orb.style.setProperty("--py",py+"px")})});
 hero.addEventListener("pointerleave",()=>{orb.style.setProperty("--px","0px");orb.style.setProperty("--py","0px")});
 $$("[data-mag]").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate3d(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px,0)`});b.addEventListener("pointerleave",()=>{b.style.transform=""})});
}

/* ---------- hero mesh: only continuous loop on the page; paused off-screen / hidden / on small screens is lighter ---------- */
(function(){const cv=$("#mesh"),x=cv.getContext&&cv.getContext("2d");if(!x)return;let W,H,N=[],mx=-999,my=-999,vis=true,raf=0,col="#22d3ee";
 const color=()=>{col=getComputedStyle(root).getPropertyValue("--cy").trim()||col};
 function size(){const d=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
  const n=Math.min(W<700?26:54,Math.floor(W/20));N=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}))}
 function draw(){raf=0;x.clearRect(0,0,W,H);x.fillStyle=x.strokeStyle=col;
  for(const a of N){if(!reduce){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;const dx=mx-a.x,dy=my-a.y;if(dx*dx+dy*dy<22500){a.x+=dx*.01;a.y+=dy*.01}}
   x.globalAlpha=.65;x.beginPath();x.arc(a.x,a.y,1.5,0,6.3);x.fill()}
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const dx=N[i].x-N[j].x,dy=N[i].y-N[j].y,q=dx*dx+dy*dy;if(q<12100){x.globalAlpha=(1-q/12100)*.3;x.beginPath();x.moveTo(N[i].x,N[i].y);x.lineTo(N[j].x,N[j].y);x.stroke()}}
  if(vis&&!reduce)raf=requestAnimationFrame(draw)}
 const go=()=>{if(!raf)raf=requestAnimationFrame(draw)};
 cv.parentElement.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
 new IntersectionObserver(es=>{vis=es[0].isIntersecting&&!document.hidden;if(vis)go()}).observe(cv);
 document.addEventListener("visibilitychange",()=>{vis=!document.hidden;if(vis)go()});
 let t;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(()=>{size();go()},150)});
 new MutationObserver(()=>{color();go()}).observe(root,{attributes:true,attributeFilter:["data-theme"]});
 color();size();go()})();

route(true);