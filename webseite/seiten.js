"use strict";
(() => {
  const get = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const clean = s => s.toLowerCase().replaceAll("ß","ss").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const matches = (s,q) => clean(q).trim().split(/\s+/).every(word=>clean(s).includes(word));
  if(get("#find")){
    const update=()=>{
      let count=0;
      all(".morepages a").forEach(a=>{
        const slug=a.getAttribute("href").split(".")[0];
        a.hidden=!matches((window.indexTexte?.[slug] || "")+" "+a.textContent,get("#find").value);
        if(!a.hidden) count++;
      });
      all(".directory").forEach(section=>{section.hidden=!section.querySelector("a:not([hidden])");});
      get(".empty").hidden=count>0;
    };
    get("#find").addEventListener("input",update);
    window.addEventListener("pageshow",update);
  }
  if(get("#suche")){
    const update=()=>{
      let count=0;
      const year=get("#jahr").value;
      all(".entry").forEach(item=>{
        item.hidden=!!((year && item.dataset.year!==year) || !matches(item.textContent+" "+item.dataset.year,get("#suche").value));
        if(!item.hidden)count++;
      });
      get("output").textContent=count+" Treffer";
      get(".empty").hidden=count>0;
    };
    get("#clearFilters")?.addEventListener("click",()=>{
      get("#suche").value=""; get("#jahr").selectedIndex=0; update(); get("#suche").focus();
    });
    get("#suche").addEventListener("input",update);
    get("#jahr").addEventListener("change",update);
    window.addEventListener("pageshow",update);
    update();
  }
  get(".print")?.addEventListener("click",()=>window.print());
})();
