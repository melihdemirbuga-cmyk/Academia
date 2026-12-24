"use strict";
(() => {
  // Dateiname ohne .html, dann die Menütexte in Deutsch, Englisch und Türkisch.
  const groups = [
    [["Schule","School","Okul"],"#ffd039","M3 5q5-2 9 1q4-3 9-1v14q-5-2-9 1q-4-3-9-1zM12 6v14",[
      ["angebote","Angebote im Überblick","Program overview","Genel bakış"],
      ["mentoring","Mentoring","Mentoring","Mentorluk"],
      ["woechentliches-treffen","Wöchentliche Treffen","Weekly meetings","Haftalık buluşmalar"],
      ["msa-und-abiturvorbereitung","MSA und Abitur","Exam preparation","Sınav hazırlığı"],
      ["lerncamps","Lerncamps","Study camps","Eğitim kampları"],
      ["bildungsreisen","Bildungsreisen","Study trips","Eğitim gezileri"],
      ["freizeitgestaltungen","Freizeit und Sport","Leisure and sport","Spor ve etkinlikler"],
      ["beratung","Elternberatung","Parent support","Veli danışmanlığı"],
      ["hausbesuche","Hausbesuche","Home visits","Ev ziyaretleri"],
      ["werteerziehung","Werte im Alltag","Everyday values","Günlük değerler"]]],
    [["Studium","Studies","Üniversite"],"#a9dcd1","M2 9l10-5 10 5-10 5zM6 11v6q6 4 12 0v-6M22 9v8",[
      ["studenten-academia","Studenten Academia","Student community","Öğrenci topluluğu"],
      ["studienvorbereitungen","Studienstart","Starting university","Üniversiteye hazırlık"],
      ["seminare","Beruf und Karriere","Careers","Meslek ve kariyer"],
      ["unterkunftsmoeglichkeiten","Wohnen in Berlin","Housing in Berlin","Berlin’de konaklama"],
      ["freizeitgestaltung","Freizeit im Studium","Student activities","Öğrenci etkinlikleri"],
      ["exkursionen","Exkursionen","Excursions","Geziler"]]],
    [["Projekte","Projects","Projeler"],"#c4b8ef","M12 2l2.8 6.7 7.2.6-5.5 4.8 1.7 7L12 17.3 5.8 21l1.7-6.9L2 9.3l7.2-.6z",[
      ["lerncafe","Lerncafé 2026 · Rückblick","Maths café 2026 · archive","Matematik 2026 · arşiv"],
      ["ideen","Deine Idee","Your idea","Fikrin"],
      ["projekte","Unsere Projekte","Our projects","Projelerimiz"],
      ["die-leseeulen-alt","Die Leseeulen","Reading Owls","Okuma Kulübü"],
      ["lesetipps","Lesetipps","Reading tips","Okuma önerileri"],
      ["lesepass","Lesepass","Reading passport","Okuma kartı"],
      ["lesenacht","Lesenacht","Reading night","Okuma gecesi"],
      ["lesewettbewerb","Lesewettbewerb","Reading contest","Okuma yarışması"]]],
    [["Ehrenamt","Volunteer","Gönüllülük"],"#ffbd91","M12 21L3 12C-2 5 7 0 12 7c5-7 14-2 9 5z",[
      ["werde-aktiv","Mitmachen","Get involved","Katıl"],
      ["events-seminare","Seminare","Seminars","Seminerler"],
      ["fortbildungen","Fortbildungen","Team training","Ekip eğitimi"],
      ["tipps-fuer-ein-erfolgreiches-mentoren","Mentoring-Handbuch","Mentor guide","Mentor rehberi"],
      ["rueckmeldung","Bericht einreichen","Submit a report","Rapor gönder"]]],
    [["Berichte","Reports","Raporlar"],"#fbb6c3","M5 2h10l4 4v16H5zM14 2v6h5M9 12h6M9 16h6",[
      ["berichte","Jahresberichte","Annual reports","Yıllık raporlar"],
      ["bericht-sek-1","Sekundarstufe I 2024","Middle school 2024","Ortaokul 2024"],
      ["bericht-sek-2","Sekundarstufe II 2024","High school 2024","Lise 2024"],
      ["bericht-uni","Universität 2024","University 2024","Üniversite 2024"],
      ["finanzen","Jahresabschlüsse","Financial reports","Mali tablolar"],
      ["veranstaltungen","Veranstaltungen & Archiv","Events & archive","Etkinlikler ve arşiv"],
      ["beitraege","Vereinsblog","Blog","Dernek blogu"]]],
    [["Verein","About us","Dernek"],"#b8dafa","M12 3a4 4 0 1 1 0 8 4 4 0 1 1 0-8M4 21q0-7 8-7t8 7z",[
      ["ueber-uns","Über uns","About Academia","Hakkımızda"],

      ["kontakt","Kontakt","Contact","İletişim"],
      ["satzung","Satzung","Statutes","Tüzük"],
      ["transparenz","Transparenz","Transparency","Şeffaflık"],
      ["impressum","Impressum","Legal notice","Künye"],
      ["datenschutzerklaerung","Datenschutz","Privacy","Veri koruma"]]]
  ];
  const $ = sel => document.querySelector(sel);
  const all = sel => [...document.querySelectorAll(sel)];
  const bar=$("header"), triggers=$(".triggers"), panel=$("#nav"), grid=$(".navgrid"), menu=$("#menu"), input=$("#quick");
  const compact=matchMedia("(max-width: 999px)");
  const here=(location.pathname || "").split("/").pop() || "index.html";
  const clean=s=>s.toLowerCase().replaceAll("ß","ss").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  let timer, origin, locked=false, noHits;
  function filter(){
    const tokens=clean(input.value).trim().split(/\s+/);
    let count=0;
    all(".navgrid a").forEach(a=>{
      a.hidden=!tokens.every(part=>a.dataset.match.includes(part));
      if(!a.hidden) count++;
    });
    all(".navcol").forEach(col=>col.hidden=!col.querySelector("a:not([hidden])"));
    panel.scrollTop=0;
    grid.classList.toggle("filtered",Boolean(input.value));
    $("#hits").textContent=input.value?(count?String(count):noHits):"";
  }
  function draw(){
    const i=({de:0,en:1,tr:2})[document.documentElement.lang]||0;
    triggers.replaceChildren();grid.replaceChildren();
    const [home,find,deep,close,none,nav,search]=[
      ["Startseite","Thema finden …","Seitensuche ↗","Menü schließen","Kein Treffer","Hauptnavigation","Suche"],
      ["Home","Find a topic …","Site search (DE) ↗","Close menu","No results","Navigation","Search"],
      ["Ana sayfa","Konu ara …","Sitede ara (DE) ↗","Menüyü kapat","Sonuç yok","Ana menü","Ara"]
    ][i];
    noHits=none;
    $(".homeLink").textContent=home; $(".deep").textContent=deep;
    $(".choose")?.setAttribute("aria-label",["Angebote filtern","Filter activities","Etkinlikleri filtrele"][i]);
    $(".lookup").setAttribute("aria-label",search);
    $("#nav .dismiss").setAttribute("aria-label",close);panel.setAttribute("aria-label",nav);
    triggers.setAttribute("aria-label",nav);
    input.placeholder=find;input.setAttribute("aria-label",find);
    groups.forEach(([title,color,path,links],n)=>{
      const trigger=document.createElement("button"), col=document.createElement("div");
      trigger.type="button";trigger.textContent=title[i];
      trigger.setAttribute("aria-expanded","false");trigger.setAttribute("aria-controls","nav");
      trigger.style.setProperty("--tint",color); col.style.setProperty("--tint",color);
      col.className="navcol";
      col.innerHTML='<strong><svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="'+path+'"></path></svg>'+title[i]+'</strong>';
      links.forEach(([slug,...labels])=>{
        const link=document.createElement("a");
        link.href=slug+".html";if(slug==="lerncafe")link.className="priority";link.textContent=labels[i];
        if(link.getAttribute("href")===here){link.setAttribute("aria-current","page");trigger.classList.add("current");}
        link.dataset.match=clean([slug,...title,...labels,...(slug==="lerncafe"?["Schule Spandau Mathematik Nachhilfe Quiz Hausaufgaben Mathehilfe Eltern Lerncafe"]:[]),...(slug==="veranstaltungen"?["Camps Flyer Plakate Amsterdam Rom Reisen"]:[]),...(slug==="beratung"?["Familie Eltern"]:[]),...(slug==="finanzen"?["Finanzen Finanzberichte Jahresabschluss"]:[])].join(" "));
        col.append(link);
      });
      grid.append(col);triggers.append(trigger);
      trigger.addEventListener("pointerenter",e=>{
        if(e.pointerType==="mouse"&&!compact.matches){locked=false;show(n,trigger);}
      });
      trigger.addEventListener("click",e=>{
        if(locked && origin===trigger&&!panel.hidden){hide();return;}
        show(n,trigger);locked=true;
        if(!e.detail) col.querySelector("a:not([hidden])")?.focus();
      });
      trigger.addEventListener("keydown",e=>{
        if(e.key==="ArrowDown"){
          e.preventDefault();show(n,trigger);locked=true;
          (col.querySelector("a:not([hidden])")||input).focus();
        }
      });
    });
    filter();
  }
  function show(n,b){
    clearTimeout(timer);
    const previous=origin;
    origin=b;
    if($("#langs")){$("#langs").hidden=true;$("#lang").setAttribute("aria-expanded","false");}
    if(panel.hidden){panel.hidden=false;panel.scrollTop=0;}
    else if(origin!==menu && origin!==previous && input.value && document.activeElement!==input){input.value="";filter();}
    bar.classList.add("open");
    menu.setAttribute("aria-expanded","true");
    all(".triggers button").forEach((el,k)=>el.setAttribute("aria-expanded",String(k===n)));
    all(".navcol").forEach((col,k)=>col.classList.toggle("active",k===n));
  }
  function hide(focus=false){
    clearTimeout(timer);
    if(panel.hidden)return;
    panel.hidden=true;locked=false;bar.classList.remove("open");
    all(".triggers button,#menu").forEach(el=>el.setAttribute("aria-expanded","false"));
    input.value="";filter();
    if(focus)origin?.focus();
  }
  const leave=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!locked&&!panel.contains(document.activeElement))hide();},220);};
  [triggers,panel].forEach(el=>{
    el.addEventListener("pointerenter",()=>clearTimeout(timer));
    el.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")leave();});
  });
  menu.addEventListener("pointerenter",e=>{
    if(e.pointerType==="mouse"&&compact.matches&&panel.hidden){locked=false;show(-1,menu);}
  });
  menu.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")leave();});
  menu.addEventListener("click",()=>{if(panel.hidden||!locked){show(-1,menu);locked=true;}else hide();});
  $("#nav .dismiss").addEventListener("click",()=>hide(true));
  document.addEventListener("click",e=>{if(!e.target.closest(".triggers,#menu,#nav")||e.target.closest("#nav a"))hide();});
  document.addEventListener("focusin",e=>{if(!bar.contains(e.target))hide();});
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&!panel.hidden){e.preventDefault();hide(true);}
  });
  input.addEventListener("input",filter);
  input.addEventListener("keydown",e=>{
    if(e.key==="Enter"||e.key==="ArrowDown"){
      const first=grid.querySelector("a:not([hidden])");
      if(first){e.preventDefault();if(e.key==="Enter")first.click();else first.focus();}
    }
  });
  compact.addEventListener("change",()=>hide());
  all("#langs button").forEach(b=>b.addEventListener("click",()=>{hide();draw();}));
  window.addEventListener("pageshow",()=>hide());
  draw();
})();
