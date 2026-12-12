/* Senses Yoga School · single shared public navigation for main and sub-pages */
(()=>{
  const header=document.querySelector("body > header, header");
  if(!header)return;
  const navbar=header.querySelector(".navbar");
  if(!navbar)return;
  const depth=location.pathname.split("/").filter(Boolean).length-(location.pathname.endsWith("/")?0:1);
  const root="../".repeat(Math.max(0,depth));
  const links=[["Discover","index.html"],["Schools","schools.html"],["Library","library.html"],["Campus","calendar.html"],["Impact","impact.html"],["Support","support.html"]];
  const current=location.pathname.split("/").filter(Boolean).pop()||"index.html";
  const activePage={
    "practice.html":"calendar.html","programs-workshops.html":"calendar.html","join.html":"calendar.html","about.html":"index.html","community-in-practice.html":"index.html",
    "wellness.html":"schools.html","ecology.html":"schools.html","creative-arts.html":"schools.html","specialized-studies.html":"schools.html","heroic-yogi-apprenticeship.html":"schools.html",
    "lead.html":"schools.html","catalog.html":"schools.html","apprenticeship-placements.html":"schools.html",
    "volunteer.html":"calendar.html","serve.html":"calendar.html","yagi.html":"schools.html","field-notes.html":"library.html","field-book.html":"library.html"
  }[current]||current;
  let brand=navbar.querySelector(".brand");
  if(!brand){
    brand=document.createElement("a");brand.className="brand";brand.href=root+"index.html";brand.setAttribute("aria-label","Senses Yoga School home");
    navbar.prepend(brand);
  }
  brand.href=root+"index.html";
  brand.setAttribute("aria-label","Senses Yoga School home");
  let logo=brand.querySelector("img");
  if(!logo){logo=document.createElement("img");brand.append(logo);}
  logo.src=root+"assets/senses-yoga-logo.png";logo.alt="Senses Yoga School";logo.decoding="async";
  let nav=navbar.querySelector(".nav");
  if(!nav){nav=document.createElement("nav");nav.className="nav";navbar.append(nav);}
  nav.innerHTML=links.map(([label,href])=>'<a href="'+root+href+'"'+(activePage===href?' aria-current="page"':'')+'>'+label+'</a>').join("");
  nav.setAttribute("aria-label","Main school navigation");nav.id="site-main-navigation";
  let actions=navbar.querySelector(".actions");
  if(!actions){actions=document.createElement("div");actions.className="actions";navbar.append(actions);}
  actions.innerHTML="";actions.hidden=true;actions.style.display="none";
  const footerNav=document.querySelector('footer nav[aria-label="Footer navigation"], footer nav');
  if(footerNav){const schoolLink=footerNav.querySelector('a[href$="schools.html"]');if(schoolLink)schoolLink.textContent="Schools";}

  let menu=navbar.querySelector(".menu");
  if(!menu){menu=document.createElement("button");menu.className="menu";navbar.insertBefore(menu,nav);}
  const fresh=menu.cloneNode(false);fresh.textContent="Menu";fresh.type="button";fresh.setAttribute("aria-expanded","false");fresh.setAttribute("aria-controls",nav.id);fresh.setAttribute("aria-label","Open navigation menu");menu.replaceWith(fresh);
  const setOpen=open=>{nav.classList.toggle("open",open);fresh.setAttribute("aria-expanded",String(open));fresh.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");};
  fresh.addEventListener("click",()=>setOpen(!nav.classList.contains("open")));
  nav.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){setOpen(false);fresh.focus();}});
  document.addEventListener("click",e=>{if(nav.classList.contains("open")&&!header.contains(e.target))setOpen(false);});
  if(window.matchMedia){const mq=window.matchMedia("(min-width: 901px)");mq.addEventListener?.("change",e=>{if(e.matches)setOpen(false);});}
  // Generate concise section shortcuts on long pages, using only top-level section headings.
  const main=document.querySelector("main");
  if(main&&!main.classList.contains("senses-home-redesign")&&!main.querySelector(".page-jump-nav")){
    const pageSections=[...main.querySelectorAll(":scope > section")];
    const sectionItems=pageSections.map(section=>{
      const heading=section.querySelector(":scope > .wrap > h2, :scope > .wrap > .home-section-heading > h2, :scope > h2");
      if(!heading)return null;
      const label=(heading.textContent||"").replace(/\s+/g," ").trim();
      if(!label)return null;
      if(!section.id)section.id="section-"+label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,42);
      return {section,label};
    }).filter(Boolean);
    if(sectionItems.length>=4){
      const shortcuts=document.createElement("nav");
      shortcuts.className="page-jump-nav";
      shortcuts.setAttribute("aria-label","On this page");
      shortcuts.innerHTML=sectionItems.slice(0,7).map(({section,label})=>'<a href="#'+section.id+'">'+label+'</a>').join("");
      const firstSection=pageSections[0];
      if(firstSection)firstSection.after(shortcuts);else main.prepend(shortcuts);
    }
  }
})();
