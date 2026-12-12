/* Senses Yoga School · single shared public navigation for main and sub-pages */
(()=>{
  const header=document.querySelector("body > header, header");
  if(!header)return;
  const navbar=header.querySelector(".navbar");
  if(!navbar)return;
  const depth=location.pathname.split("/").filter(Boolean).length-(location.pathname.endsWith("/")?0:1);
  const root="../".repeat(Math.max(0,depth));
  const links=[["Practice","practice.html"],["Programs & Workshops","programs-workshops.html"],["Learn","learn.html"],["Serve","serve.html"],["Schools","schools.html"],["Library","library.html"],["Calendar","calendar.html"]];
  const current=location.pathname.split("/").filter(Boolean).pop()||"index.html";
  const activePage={
    "programs-workshops.html":"programs-workshops.html",
    "wellness.html":"schools.html","ecology.html":"schools.html","creative-arts.html":"schools.html","specialized-studies.html":"schools.html",
    "lead.html":"learn.html","catalog.html":"learn.html","apprenticeship-placements.html":"learn.html","heroic-yogi-apprenticeship.html":"learn.html",
    "volunteer.html":"serve.html","yagi.html":"serve.html","field-notes.html":"library.html","field-book.html":"library.html"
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
  actions.innerHTML='<a class="button" href="'+root+'support.html">Support</a>';
  let menu=navbar.querySelector(".menu");
  if(!menu){menu=document.createElement("button");menu.className="menu";navbar.insertBefore(menu,nav);}
  const fresh=menu.cloneNode(false);fresh.textContent="Menu";fresh.type="button";fresh.setAttribute("aria-expanded","false");fresh.setAttribute("aria-controls",nav.id);fresh.setAttribute("aria-label","Open navigation menu");menu.replaceWith(fresh);
  const setOpen=open=>{nav.classList.toggle("open",open);fresh.setAttribute("aria-expanded",String(open));fresh.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");};
  fresh.addEventListener("click",()=>setOpen(!nav.classList.contains("open")));
  nav.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){setOpen(false);fresh.focus();}});
  document.addEventListener("click",e=>{if(nav.classList.contains("open")&&!header.contains(e.target))setOpen(false);});
  if(window.matchMedia){const mq=window.matchMedia("(min-width: 901px)");mq.addEventListener?.("change",e=>{if(e.matches)setOpen(false);});}
})();
