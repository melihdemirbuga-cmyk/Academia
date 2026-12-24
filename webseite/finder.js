"use strict";
(() => {
  const box=document.querySelector("#finder");
  if(!box.showModal)return;
  const $=s=>box.querySelector(s), opener=document.querySelector("#findOffer");
  const locales={
    de:["Was passt zu dir?","Was suchst du gerade?","Dein Vorschlag","Zurück","Neu starten","Zum Angebot ↗","Schließen","Weitere Angebote","Auswahl"],
    en:["What suits you?","What are you looking for?","Our suggestion","Back","Start again","View activity (DE) ↗","Close","More activities","Selection"],
    tr:["Sana ne uygun?","Ne arıyorsun?","Önerimiz","Geri","Başa dön","İncele (DE) ↗","Kapat","Diğer seçenekler","Seçim"]
  };
  const routes=[
    [["Ich gehe zur Schule","I’m at school","Öğrenciyim"],[
      ["msa-und-abiturvorbereitung","Mathe üben","Practise maths","Matematik çalışmak"],
      ["msa-und-abiturvorbereitung","Prüfungen vorbereiten","Prepare for exams","Sınavlara hazırlanmak"],
      ["mentoring","Mit jemandem reden","Talk to someone","Biriyle konuşmak"],
      ["freizeitgestaltungen","Etwas mit anderen unternehmen","Meet other young people","Yeni arkadaşlar edinmek"]]],
    [["Ich studiere oder möchte studieren","I’m a student or starting university","Üniversitedeyim ya da hazırlanıyorum"],[
      ["studienvorbereitungen","Ins Studium starten","Start university","Üniversiteye başlamak"],
      ["unterkunftsmoeglichkeiten","Ein Zimmer finden","Find a room","Oda bulmak"],
      ["seminare","Den Berufseinstieg planen","Start my career","Kariyer planlamak"]]],
    [["Ich bin Mutter oder Vater","I’m a parent","Veliyim"],[
      ["beratung","Beratung zum Schulalltag","School advice","Okul danışmanlığı"],
      ["msa-und-abiturvorbereitung","Lernhilfe und Prüfungen","Learning and exams","Ders ve sınav desteği"],
      ["die-leseeulen-alt","Lesen fördern","Encourage reading","Okumayı teşvik etmek"]]],
    [["Ich will mich engagieren","I want to volunteer","Gönüllü olmak istiyorum"],[
      ["werde-aktiv","Als Mentor:in starten","Become a mentor","Mentor olmak"],
      ["fortbildungen","Mich weiterbilden","Find training","Eğitim almak"],
      ["rueckmeldung","Einen Bericht einreichen","Submit a report","Rapor göndermek"]]]
  ];
  const summaries={

    "msa-und-abiturvorbereitung":["Entdecke Lernhilfe und Möglichkeiten zur Prüfungsvorbereitung.","Prepare for your MSA or Abitur exams with others.","MSA veya Abitur sınavlarına birlikte hazırlanın."],
    "mentoring":["Besprich deine Pläne und Fragen mit einer festen Ansprechperson.","Talk about your goals with a mentor who gets to know you.","Hedeflerini ve sorularını bir mentorla konuş."],
    "freizeitgestaltungen":["Mach bei Sport, Gruppentreffen und Ausflügen mit.","Join sports, group activities and excursions.","Spor etkinliklerine, buluşmalara ve gezilere katıl."],
    "studienvorbereitungen":["Tausche dich mit Studierenden über die ersten Schritte an der Uni aus.","Ask students how to get started at university.","Üniversiteye başlangıç hakkında öğrencilerle konuş."],
    "unterkunftsmoeglichkeiten":["Hol dir Tipps zur Zimmer- und WG-Suche in Berlin.","Get tips on finding a room or shared flat in Berlin.","Berlin’de oda ve paylaşımlı ev arama konusunda öneriler al."],
    "seminare":["Lerne Berufsfelder kennen und bereite deine Bewerbung vor.","Explore careers and work on your application.","Meslekleri tanı ve iş başvurunu hazırla."],
    "beratung":["Bereiten Sie ein Schulgespräch auf Deutsch oder Türkisch mit uns vor.","Prepare for a school meeting with us in German or Turkish.","Okuldaki görüşmeye bizimle Almanca veya Türkçe hazırlanın."],
    "die-leseeulen-alt":["Entdecken Sie Lesetipps und den Lesepass für Ihr Kind.","Explore reading tips and a reading passport for your child.","Çocuğunuz için okuma önerilerini ve okuma kartını keşfedin."],
    "werde-aktiv":["Unterstütze junge Menschen beim Lernen oder begleite Ausflüge.","Help young people study or join them on trips.","Gençlere derslerinde destek ol veya gezilere eşlik et."],
    "fortbildungen":["Vertiefe deine Kenntnisse für die Begleitung von Jugendgruppen.","Build your skills in working with youth groups.","Gençlik gruplarıyla çalışma becerilerini geliştir."],
    "rueckmeldung":["Schicke dem Team einen Rückblick auf deine Veranstaltung.","Send the team a short report on your activity.","Etkinliğin hakkında ekibe kısa bir rapor gönder."]
  };
  let step=0,group=0,choice=0;
  function paint(){
    const lang=document.documentElement.lang,i=({de:0,en:1,tr:2})[lang]||0,words=locales[lang]||locales.de;
    $("#finderHead").textContent=words[step];
    $("#which").textContent="0"+(step+1)+" / 03";
    $("#finderClose").setAttribute("aria-label",words[6]);
    $("#finderBack").hidden=step===0;
    $("#finderBack").textContent="← "+words[3];
    $("#finderReset").hidden=step!==2;
    $("#finderReset").textContent=words[4]+" ↺";
    const list=$("#finderList");list.replaceChildren();
    if(step===2){
      const [slug,...labels]=routes[group][1][choice],link=document.createElement("a");
      const source=document.querySelector('.navgrid a[href="'+slug+'.html"]');
      link.href=slug+".html";link.className="suggest";
      const title=document.createElement("strong"),small=document.createElement("span"),go=document.createElement("b");
      small.textContent=labels[i];title.textContent=source?.textContent||labels[i];
      go.textContent=words[5]; const desc=document.createElement("p");desc.textContent=summaries[slug][i];link.append(small,title,desc,go);
      list.append(link);
    }else{
      const names=step===0?routes.map(r=>r[0][i]):routes[group][1].map(r=>r[i+1]);
      names.forEach((name,n)=>{
        const b=document.createElement("button");b.type="button";b.textContent=name;
        b.onclick=()=>{if(step===0)group=n;else choice=n;step++;paint();};
        list.append(b);
      });
    }
    $("#finderHead").focus({preventScroll:true});
  }
  opener.hidden=false;
  opener.onclick=()=>{step=0;box.showModal();paint();};
  $("#finderClose").onclick=()=>box.close();
  $("#finderBack").onclick=()=>{step--;paint();};
  $("#finderReset").onclick=()=>{step=0;paint();};
  box.addEventListener("click",e=>{if(e.target===box)box.close();});
})();
