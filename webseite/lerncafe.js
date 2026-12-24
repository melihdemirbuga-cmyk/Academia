"use strict";
(() => {
  const $ = sel => document.querySelector(sel);
  const number = x => String(x).replace(".",",").replace("-","−");
  const levels = [[3,2,1,-1],[2,-2,-1,0],[4,1,.5,-1],[3,-1,-1,2]];
  const flight = $("#launch"), jet=$("#jet"), hint=$("#hint"), feedback=$("#flightResult");
  const sliders=[$("#slope"),$("#offset")];
  const coord=(x,y)=>[210+x*42,126-y*42];
  let level=0, success=false, run=null;
  function setJet(x,y,m){
    const [u,v]=coord(x,y);
    jet.setAttribute("transform","translate("+u+" "+v+") rotate("+(-Math.atan(m)*180/Math.PI)+")");
  }
  function draw(){
    const [x,y]=levels[level], [m,b]=sliders.map(el=>Number(el.value));
    $("#round").textContent="0"+(level+1)+" / 04";
    $("#destination").setAttribute("transform","translate("+coord(x,y).join(" ")+")");
    $("#target").textContent="Ziel ("+x+" | "+number(y)+")";
    $("#flightpath").setAttribute("d","M"+coord(-5,b-5*m).join(" ")+"L"+coord(5,b+5*m).join(" "));
    $("#intercept").setAttribute("cy",126-b*42);
    $("#equation").textContent="y = "+(!m?number(b):(m===1?"":m===-1?"−":number(m))+"x"+(b?(b>0?" + ":" − ")+Math.abs(b):""));
    $("#mVal").textContent=number(m);
    $("#bVal").textContent=number(b);
    $("#graphTitle").textContent=$("#equation").textContent+", "+$("#target").textContent;
    setJet(0,b,m);
  }
  function reset(){
    success=false;
    sliders.forEach(el=>{el.disabled=false;el.value=0;});
    feedback.classList.remove("correct");
    flight.textContent="Losfliegen ↗";
    hint.hidden=false;
    feedback.textContent="Setze für x die erste Zahl des Zielpunkts ein.";
    draw();
  }
  sliders.forEach(el=>el.addEventListener("input",()=>{
    if(run!==null) return;
    draw();
    feedback.textContent="Landung bei x = "+levels[level][0]+" prüfen? Drücke auf „Losfliegen“.";
  }));
  hint.onclick=()=>{
    const [x,y,m,b]=levels[level];
    feedback.textContent="Ein möglicher Weg mit b = "+number(b)+" und m = "+number(m)+". Dann gilt "+number(m)+" × "+x+(b<0?" − ":" + ")+Math.abs(b)+" = "+number(y)+".";
  };
  flight.onclick=()=>{
    if(run!==null)return;
    if(success){level=(level+1)%levels.length;reset();return;}
    const [x,y]=levels[level], [m,b]=sliders.map(el=>Number(el.value)), hit=x*m+b;
    sliders.forEach(el=>el.disabled=true);
    hint.hidden=true;
    const finish=()=>{
      run=null;
      success=hit===y;
      const endX= Math.abs(hit)>2.8?(Math.sign(hit)*2.8-b)/m:x;
      setJet(endX,endX*m+b,m);
      feedback.classList.toggle("correct",success);
      feedback.textContent=success?(level===3?"Alle vier Sterne getroffen!":"Treffer! Bei x = "+x+" ist y = "+number(y)+"."):"Bei x = "+x+" ergibt sich y = "+number(hit)+". Das ist "+(hit>y?"zu hoch. Verringere":"zu niedrig. Erhöhe")+" m oder b.";
      flight.textContent=success?(level===3?"Noch mal ↺":"Nächstes Ziel →"):"Erneut fliegen ↗";
      hint.hidden=success;
      sliders.forEach(el=>el.disabled=success);
      if(success&&!matchMedia("(prefers-reduced-motion: reduce)").matches)$("#destination").animate?.([{opacity:1},{opacity:.2},{opacity:1}],{duration:420,iterations:2});
    };
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){finish();return;}
    const start=performance.now();
    function fly(now){
      const t=Math.min(1,(now-start)/650);
      const u=x*t;
      if(t>=1||Math.abs(m*u+b)>=2.8)finish();
      else{setJet(u,m*u+b,m);run=requestAnimationFrame(fly);}
    }
    run=requestAnimationFrame(fly);
  };
  draw();
  // Frage, Antworten, Index der Lösung und Rechenweg
  const pool=[
    [
      ["Ein Buch hat 24 Kapitel. Du hast 25 % gelesen. Wie viele Kapitel bleiben?",["6","18","20"],1,"25 % sind ein Viertel. Ein Viertel von 24 sind 6 Kapitel. Es bleiben 24 − 6 = 18 Kapitel."],
      ["Wie viel ist ⅓ + ¼?",["7/12","2/7","1/2"],0,"Beide Brüche lassen sich in Zwölftel schreiben. 4/12 + 3/12 = 7/12."],
      ["Drei gleich lange Etappen sind zusammen 4,5 km lang. Wie weit sind fünf Etappen?",["6 km","9 km","7,5 km"],2,"Eine Etappe misst 4,5 km ÷ 3 = 1,5 km. Fünf Etappen ergeben 5 × 1,5 km = 7,5 km."],
      ["Welche Zahl erfüllt 3x + 5 = 20?",["15","5","8"],1,"Ziehe auf beiden Seiten 5 ab. Dann ist 3x = 15. Teile durch 3 und du erhältst x = 5."]
    ],[
      ["Ein rechtwinkliges Dreieck hat Katheten von 6 und 8 cm. Wie lang ist die Hypotenuse?",["14 cm","10 cm","12 cm"],1,"Nach Pythagoras gilt c² = 6² + 8² = 100. Die positive Wurzel ist 10."],
      ["Welche Lösungen hat x² − 9 = 0?",["Nur 3","Nur −3","−3 und 3"],2,"Addiere 9. Gesucht sind beide Zahlen, deren Quadrat 9 ergibt."],
      ["Die Gerade geht durch (1 | 3) und (4 | 9). Welche Steigung hat sie?",["2","3","6"],0,"Teile die Änderung in y durch die Änderung in x. (9 − 3) ÷ (4 − 1) = 2."],
      ["Ein fairer Würfel wird zweimal geworfen. Wie wahrscheinlich sind zwei Sechsen?",["1/12","1/36","1/6"],1,"Die Würfe sind unabhängig. Multipliziere die beiden Wahrscheinlichkeiten. 1/6 × 1/6 = 1/36."]
    ],[
      ["Wie lautet die Ableitung von f(x) = 3x² − 4x + 7?",["6x − 4","3x − 4","6x + 7"],0,"Die Potenzregel liefert 3 × 2x = 6x. Aus −4x wird −4. Die Konstante fällt weg."],
      ["Wo liegt der Tiefpunkt von f(x) = (x − 2)² + 3?",["(−2 | 3)","(2 | −3)","(2 | 3)"],2,"Der quadratische Term ist bei x = 2 gleich null und sonst positiv. Der kleinste Funktionswert ist 3."],
      ["Wie groß ist die Fläche unter f(x) = 2x zwischen 0 und 3?",["6","9","18"],1,"Die Fläche ist ein Dreieck mit Grundseite 3 und Höhe 6. Die Hälfte von 3 × 6 ergibt 9."],
      ["Du wirfst dreimal eine faire Münze. Wie wahrscheinlich ist genau zweimal Kopf?",["3/8","1/4","1/2"],0,"Von acht gleich wahrscheinlichen Folgen enthalten drei genau zweimal Kopf. Das sind KKZ, KZK und ZKK."]
    ]
  ];
  const stages=[...document.querySelectorAll(".stages button")],problem=$("#problem");
  let stage=0,index=0,score=0,miss=false;
  function ask(focus){
    miss=false;
    const done=index===pool[stage].length;
    $("#progress").innerHTML=pool[stage].map((_,k)=>'<i class="'+(k<index?"passed":k===index?"now":"")+'"></i>').join("");
    if(done){
      problem.innerHTML='<h3 tabindex="-1">'+score+' von 4 auf Anhieb richtig</h3><p>Vier Aufgaben geschafft. Du kannst die Runde wiederholen oder eine andere Klassenstufe ausprobieren.</p><button id="restart" class="btn">Noch eine Runde ↺</button> <a class="under" href="#empfehlungen">Weitere Lernangebote ↓</a>';
      $("#restart").onclick=()=>{index=score=0;ask(true);};
    }else{
      const [q,options,answer,solution]=pool[stage][index];
      problem.innerHTML='<small>Aufgabe '+(index+1)+' / 4</small><h3 tabindex="-1">'+q+'</h3><div class="options">'+options.map(o=>'<button>'+o+'</button>').join("")+'</div><p id="response"></p><button class="under" id="solve">Rechenweg zeigen</button><button class="btn" hidden id="continue">'+(index===3?'Ergebnis':'Weiter →')+'</button>';
      const buttons=[...problem.querySelectorAll(".options button")];
      function explain(reveal){
        if(!miss&&!reveal)score++;
        buttons.forEach((b,k)=>{b.disabled=true;b.classList.toggle("right",k===answer);});
        $("#response").textContent=(reveal?"Lösung "+options[answer]+". ":"Richtig! ")+solution;
        $("#solve").hidden=true;$("#continue").hidden=false;
        $("#continue").focus({preventScroll:true});
      }
      buttons.forEach((b,k)=>b.onclick=()=>{
        if(k===answer){explain(false);return;}
        miss=true;b.classList.add("wrong");b.disabled=true;
        $("#response").textContent="Das passt noch nicht. Versuch es erneut oder schau dir den Rechenweg an.";
        buttons.find(btn=>!btn.disabled)?.focus({preventScroll:true});
      });
      $("#solve").onclick=()=>explain(true);
      $("#continue").onclick=()=>{index++;ask(true);};
    }
    if(focus)problem.querySelector("h3").focus({preventScroll:true});
  }
  stages.forEach((b,k)=>b.onclick=()=>{
    if(stage===k)return;
    stage=k;index=score=0;
    stages.forEach(el=>el.setAttribute("aria-pressed",String(el===b)));ask(false);
  });
  ask(false);
})();
