/* Senses Yoga School · shared six-destination navigation */
(()=>{
  const header=document.querySelector("body > header, header");
  const navbar=header?.querySelector(".navbar");
  if(!header||!navbar)return;

  const current=(location.pathname.split("/").filter(Boolean).at(-1)||"index.html").toLowerCase();
  const destinations=[
    {label:"Discover",path:"",pages:["index.html","about.html"]},
    {label:"Academics",path:"schools.html",pages:["schools.html","wellness.html","ecology.html","creative-arts.html","specialized-studies.html","lead.html","heroic-yogi-apprenticeship.html","apprenticeship-placements.html","catalog.html","learn.html","heroic-yogi-atlas.html","apprentice-login.html"]},
    {label:"Library",path:"library.html",pages:["library.html","resources.html","field-notes.html","atlas.html","living-media.html","svetta-living-grid.html","field-book.html"]},
    {label:"Campus",path:"calendar.html",pages:["calendar.html","practice.html","programs-workshops.html","clubs.html","volunteer.html","serve.html","join.html","yagi.html"]},
    {label:"Impact",path:"impact.html",pages:["impact.html","community-in-practice.html"]},
    {label:"Support",path:"support.html",pages:["support.html","partner.html","sponsor-an-apprentice.html","store.html"]}
  ];
  const makeLink=(item)=>{
    const anchor=document.createElement("a");
    anchor.href="/"+item.path;
    anchor.textContent=item.label;
    if(item.pages.includes(current))anchor.setAttribute("aria-current","page");
    return anchor;
  };

  let brand=navbar.querySelector(".brand");
  if(!brand){brand=document.createElement("a");brand.className="brand";navbar.prepend(brand);}
  brand.href="/";
  brand.setAttribute("aria-label","Senses Yoga School home");
  let logo=brand.querySelector("img");
  if(!logo){logo=document.createElement("img");brand.append(logo);}
  brand.querySelector(".brand-wordmark")?.remove();
  logo.src="/assets/senses-yoga-logo.png";
  logo.alt="Senses Yoga School";
  logo.decoding="async";

  let nav=navbar.querySelector(".nav");
  if(!nav){nav=document.createElement("nav");nav.className="nav";navbar.append(nav);}
  nav.replaceChildren(...destinations.map(makeLink));
  nav.id="site-main-navigation";
  nav.setAttribute("aria-label","Main school navigation");

  const actions=navbar.querySelector(".actions");
  if(actions){actions.replaceChildren();actions.hidden=true;actions.style.display="none";}

  let menuButton=navbar.querySelector(".menu");
  if(!menuButton){menuButton=document.createElement("button");menuButton.className="menu";navbar.insertBefore(menuButton,nav);}
  const button=menuButton.cloneNode(false);
  button.type="button";
  button.className="menu";
  button.setAttribute("aria-controls",nav.id);
  menuButton.replaceWith(button);

  const setOpen=(open,{returnFocus=false}={})=>{
    nav.classList.toggle("open",open);
    nav.inert=window.matchMedia("(max-width: 900px)").matches&&!open;
    button.setAttribute("aria-expanded",String(open));
    button.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");
    button.textContent=open?"Close":"Menu";
    if(returnFocus)button.focus();
  };
  setOpen(false);
  button.addEventListener("click",()=>setOpen(button.getAttribute("aria-expanded")!=="true"));
  nav.addEventListener("click",event=>{if(event.target.closest("a"))setOpen(false);});
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&button.getAttribute("aria-expanded")==="true")setOpen(false,{returnFocus:true});
  });
  document.addEventListener("click",event=>{
    if(!header.contains(event.target))setOpen(false);
  });
  const desktop=window.matchMedia("(min-width: 901px)");
  const handleBreakpoint=event=>{if(event.matches)setOpen(false);};
  desktop.addEventListener?.("change",handleBreakpoint);

  // Long pages receive one compact in-page index; the homepage remains editorial.
  const main=document.querySelector("main");
  if(main&&!main.classList.contains("senses-home-redesign")&&!main.querySelector(".page-jump-nav")){
    const pageSections=[...main.querySelectorAll(":scope > section")];
    const items=pageSections.map(section=>{
      const heading=section.querySelector(":scope > .wrap h2, :scope > h2");
      if(!heading)return null;
      const full=(heading.textContent||"").replace(/\s+/g," ").trim();
      if(!full)return null;
      if(!section.id)section.id="section-"+full.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,42);
      const label=section.dataset.navLabel||full;
      return {section,label:label.length>34?label.slice(0,31).trim()+"…":label};
    }).filter(Boolean);
    if(items.length>=4){
      const shortcuts=document.createElement("nav");
      shortcuts.className="page-jump-nav";
      shortcuts.setAttribute("aria-label","On this page");
      items.slice(0,8).forEach(({section,label})=>{
        const anchor=document.createElement("a");
        anchor.href="#"+section.id;
        anchor.textContent=label;
        shortcuts.append(anchor);
      });
      pageSections[0]?.after(shortcuts);
    }
  }

  const footer=document.querySelector("footer");
  if(footer){
    const footerContainer=footer.querySelector(".wrap")||footer;
    let footerNav=footer.querySelector('nav[aria-label="Footer navigation"], footer nav');
    if(!footerNav){footerNav=document.createElement("nav");footerContainer.append(footerNav);}
    footerNav.className="site-footer-nav";
    footerNav.setAttribute("aria-label","Footer navigation");
    footerNav.replaceChildren(...destinations.map(item=>{
      const anchor=document.createElement("a");
      anchor.href="/"+item.path;
      anchor.textContent=item.label;
      return anchor;
    }));
  }
})();