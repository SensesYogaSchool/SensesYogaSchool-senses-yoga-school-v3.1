/* Senses Yoga School · shared navigation and page shortcuts */
(()=>{
  const header=document.querySelector("body > header, header");
  const navbar=header?.querySelector(".navbar");
  if(!navbar)return;
  const segments=location.pathname.split("/").filter(Boolean);
  const root="../".repeat(Math.max(0,segments.length-(location.pathname.endsWith("/")?0:1)));
  const current=segments.at(-1)||"index.html";
  const schoolLinks=[
    ["School of Wellness","wellness.html"],
    ["School of Ecology · Prakṛti","ecology.html"],
    ["Specialized Studies","specialized-studies.html"],
    ["Nāṭyaśāstra & Creative Arts","creative-arts.html"]
  ];
  const programLinks=[
    ["Yoga For Life","wellness.html"],
    ["YAGI · Garden & Ecology","ecology.html#yagi"],
    ["Heroic Yogi Apprenticeship","lead.html"],
    ["Dream Connections","specialized-studies.html#dream-connections"],
    ["Nāda · Sound & MOGA","creative-arts.html#nada-sound"]
  ];
  const mainLinks=[
    ["Discover","index.html"],
    ["Library","library.html"],
    ["Campus","calendar.html"],
    ["Impact","impact.html"],
    ["Support","support.html"]
  ];
  const href=(path)=>root+path;
  const link=(label,path)=>{
    const a=document.createElement("a");
    a.href=href(path);a.textContent=label;
    if(current===path.split("#")[0])a.setAttribute("aria-current","page");
    return a;
  };
  let brand=navbar.querySelector(".brand");
  if(!brand){brand=document.createElement("a");brand.className="brand";navbar.prepend(brand);}
  brand.href=href("index.html");brand.setAttribute("aria-label","Senses Yoga School home");
  let logo=brand.querySelector("img");
  if(!logo){logo=document.createElement("img");brand.append(logo);}
  logo.src=href("assets/senses-yoga-logo.png");logo.alt="Senses Yoga School";logo.decoding="async";

  let nav=navbar.querySelector(".nav");
  if(!nav){nav=document.createElement("nav");nav.className="nav";navbar.append(nav);}
  nav.replaceChildren();
  nav.setAttribute("aria-label","Main school navigation");nav.id="site-main-navigation";
  nav.append(link("Discover","index.html"));
  const makeGroup=(label,items,paths)=>{
    const details=document.createElement("details");details.className="nav-dropdown";
    const summary=document.createElement("summary");summary.textContent=label;
    const menu=document.createElement("div");menu.className="nav-dropdown-menu";
    items.forEach(([text,path])=>menu.append(link(text,path)));
    details.append(summary,menu);
    if(paths.includes(current))details.dataset.current="true";
    nav.append(details);
  };
  makeGroup("Schools",schoolLinks,schoolLinks.map(x=>x[1]));
  makeGroup("Programs",programLinks,programLinks.map(x=>x[1].split("#")[0]));
  mainLinks.slice(1).forEach(([label,path])=>nav.append(link(label,path)));

  let actions=navbar.querySelector(".actions");
  if(actions){actions.replaceChildren();actions.hidden=true;actions.style.display="none";}
  let menuButton=navbar.querySelector(".menu");
  if(!menuButton){menuButton=document.createElement("button");menuButton.className="menu";navbar.insertBefore(menuButton,nav);}
  const fresh=menuButton.cloneNode(false);fresh.textContent="Menu";fresh.type="button";
  fresh.setAttribute("aria-expanded","false");fresh.setAttribute("aria-controls",nav.id);
  fresh.setAttribute("aria-label","Open navigation menu");menuButton.replaceWith(fresh);
  const setOpen=open=>{nav.classList.toggle("open",open);fresh.setAttribute("aria-expanded",String(open));fresh.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");};
  fresh.addEventListener("click",()=>setOpen(!nav.classList.contains("open")));
  nav.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){setOpen(false);nav.querySelectorAll("details[open]").forEach(d=>d.open=false);fresh.focus();}});
  document.addEventListener("click",e=>{if(!header.contains(e.target)){setOpen(false);nav.querySelectorAll("details[open]").forEach(d=>d.open=false);}});
  if(window.matchMedia)window.matchMedia("(min-width: 901px)").addEventListener?.("change",e=>{if(e.matches)setOpen(false);});

  // The homepage stays editorial; all other long pages receive page-specific section shortcuts.
  const main=document.querySelector("main");
  if(main&&!main.classList.contains("senses-home-redesign")&&!main.querySelector(".page-jump-nav")){
    const sections=[...main.querySelectorAll(":scope > section")];
    const items=sections.map(section=>{
      const heading=section.querySelector(":scope > .wrap h2, :scope > h2");
      if(!heading)return null;
      const full=(heading.textContent||"").replace(/\s+/g," ").trim();
      if(!full)return null;
      if(!section.id)section.id="section-"+full.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,42);
      const label=(section.dataset.navLabel||full);
      return {section,label:label.length>34?label.slice(0,31).trim()+"…":label};
    }).filter(Boolean);
    if(items.length>=4){
      const shortcuts=document.createElement("nav");shortcuts.className="page-jump-nav";
      shortcuts.setAttribute("aria-label","On this page");
      items.slice(0,8).forEach(({section,label})=>{
        const a=document.createElement("a");a.href="#"+section.id;a.textContent=label;shortcuts.append(a);
      });
      if(sections[0])sections[0].after(shortcuts);else main.prepend(shortcuts);
    }
  }
  const footerNav=document.querySelector('footer nav[aria-label="Footer navigation"], footer nav');
  if(footerNav){const schools=footerNav.querySelector('a[href$="schools.html"]');if(schools)schools.textContent="Schools";}
})();