// Pro Angebot stehen hier Titel, Beschreibung, zweiter Absatz und Bildunterschrift.
const content = {
  de: {
    skip:"Zu den Angeboten", home:"Start", offers:"Angebote", about:"Über uns", contact:"Kontakt", join:"Mitmachen", scroll:"Scrollen",
    menu:"Menü", language:"Sprache wählen", prev:"Vorherige Szene", next:"Nächste Szene", top:"Nach oben", copy:"E-Mail-Adresse kopieren", copied:"Adresse kopiert", manual:"Adresse bitte markieren und kopieren.",
    scenes:[
      ["Dein Weg.","Dein Berlin.","Mentoring, Bildung und Freizeit für junge Menschen mit Migrations- oder Fluchterfahrung in Berlin.","Angebote entdecken"],
      ["Dein Ziel.","Dein Tempo.","Eine Prüfung steht an? Bei unseren Treffen und in den Ferien übst du mit Menschen, die sich Zeit für deine Fragen nehmen.","Lerncamps entdecken"],
      ["Dein Spiel.","Dein Team.","Raus aus dem Klassenzimmer und rein in die Stadt. Bei Sport und Ausflügen lernst du andere Jugendliche aus Berlin kennen.","Freizeit entdecken"]
    ],
    offerTitle:"Was brauchst du gerade?",
    items:{
      mentoring:["Mentoring","Du willst mit jemandem über die Schule, deine Pläne oder den Alltag in Berlin sprechen? Bei regelmäßigen Treffen hört dir eine Mentorin oder ein Mentor zu. Ihr legt gemeinsam fest, was du erreichen möchtest.","Auch die Gruppe gehört dazu. Ihr plant eure nächsten Treffen und probiert bei Ausflügen neue Dinge aus.","Zeit für deine Fragen"],
      schule:["Lernhilfe & Prüfungen","Ob Bruchrechnung oder Textanalyse, bring einfach die Aufgabe mit, an der du gerade festhängst. Im Mentoring gibt es für die Klassen 1 bis 13 kostenlose Unterstützung in allen Schulfächern.","Ihr arbeitet einzeln oder in der Gruppe, wiederholt Unterrichtsstoff und bereitet euch auf BBR, MSA oder Abitur vor.","Schritt für Schritt"],
      lerncamps:["Lerncamps in den Ferien","Im Lerncamp hast du Zeit für das, was im Schuljahr zu kurz kam. Mit Lehrkräften, Sozialpädagoginnen und Sozialpädagogen sowie deinem Mentoring-Team kannst du Stoff nachholen und für Prüfungen üben.","Zwischendurch ist Platz für Sport und kreative Projekte. Schreib uns, wenn du wissen möchtest, wann das nächste Camp stattfindet und wer mitfahren kann.","Ferien mit neuen Ideen"],
      freizeit:["Freizeit & Bildungsreisen","Beim Sport, bei einem Ausflug durch Berlin oder auf einer gemeinsamen Reise lernst du Leute außerhalb deiner Schule kennen. Bring deine Ideen für das nächste Gruppentreffen mit.","Auf Bildungsreisen entdeckt ihr neue Orte und lernt andere Lebensweisen kennen. Frag uns, welche Unternehmungen gerade geplant sind.","Raus mit euch!"],
      studium:["Studium & Beruf","Wie finde ich ein Studium, das zu mir passt? Was gehört in eine Bewerbung? Bei der Studenten Academia kannst du dich mit Studierenden austauschen und in Seminaren an deinen beruflichen Plänen arbeiten.","Für den Start in Berlin bekommst du auch Tipps zur Zimmer- und WG-Suche. Der Verein betreibt selbst keine Wohnheime.","Ankommen in Berlin"],
      eltern:["Beratung für Eltern","Sie haben Fragen zum Schulalltag Ihres Kindes oder möchten sich auf ein Gespräch mit einer Lehrkraft vorbereiten? Unsere Mentorinnen und Mentoren beraten Familien auf Deutsch und Türkisch.","Nach Absprache sind auch ein Gespräch bei Ihnen zu Hause oder eine Begleitung zur Schulsprechstunde möglich.","Gemeinsam zuhören"],
      leseeulen:["Die Leseeulen","Welches Buch passt zu mir? Beim Projekt Die Leseeulen können Kinder Bücher nach ihren Interessen entdecken. Ein Lesepass macht sichtbar, wie oft sie schon gelesen haben.","Zu den Projektideen gehören auch gemeinsame Lesenächte. Schreiben Sie uns, wenn Sie sich für das Projekt interessieren.","Noch eine Seite!"]
    },
    inquiry:"Angebot anfragen",topic:"Anfrage", letter:"Hallo Academia Berlin,\n\nich interessiere mich für das folgende Angebot und möchte mehr darüber erfahren.", dates:"Wann und wo findet das nächste Treffen statt? Wie kann ich teilnehmen?",
    history:"2012 haben Berlinerinnen und Berliner mit überwiegend türkischer Migrationsgeschichte Academia Berlin e.V. gegründet. Heute bringen wir in ganz Berlin Kinder und Jugendliche mit Menschen zusammen, die ihre Erfahrungen weitergeben.",
    values:"Ob du gerade angekommen oder hier aufgewachsen bist, bei uns bist du willkommen. Herkunft, Glaube und das Einkommen deiner Familie entscheiden bei uns nicht darüber, wer mitlernen und mitgestalten kann.",
    transparency:"Transparenz", joinTitle:"Wie möchtest du mitmachen?",
    participate:"Ich möchte dabei sein",participateText:"Schreib uns, was dich interessiert und in welchem Bezirk du suchst. Du kannst auch erst einmal fragen, welche Gruppe zu dir passt.",ask:"Nachricht schreiben",
    volunteer:"Ich möchte Mentor:in werden",volunteerText:"Du hast Zeit für regelmäßige Treffen und möchtest junge Menschen beim Lernen oder im Alltag begleiten? Erzähl uns kurz von dir und deinen Ideen.",volunteerCta:"Als Mentor:in melden",
    mailStart:"Hallo Academia Berlin,\n\nich möchte gerne mitmachen. Welche Möglichkeiten gibt es für mich?",mailVolunteer:"Hallo Academia Berlin,\n\nich möchte mich ehrenamtlich im Mentoring engagieren. Wie kann ich euch kennenlernen?",
    images:"KI-generierte Szenen",charter:"Satzung",imprint:"Impressum",privacy:"Datenschutz"
  },
  tr:{
    skip:"Programlara geç",home:"Ana sayfa",offers:"Programlar",about:"Hakkımızda",contact:"İletişim",join:"Katıl",scroll:"Aşağı kaydır",
    menu:"Menü",language:"Dil seç",prev:"Önceki sahne",next:"Sonraki sahne",top:"Başa dön",copy:"E-posta adresini kopyala",copied:"Adres kopyalandı",manual:"Lütfen adresi seçip kopyala.",
    scenes:[
      ["Senin yolun.","Senin Berlin’in.","Berlin’de göç etmiş veya ülkesinden ayrılmak zorunda kalmış gençler için mentorluk, eğitim ve sosyal etkinlikler.","Programları keşfet"],
      ["Senin hedefin.","Senin hızın.","Sınavın mı yaklaşıyor? Buluşmalarımızda ve tatillerde sorularına zaman ayıran insanlarla birlikte çalışabilirsin.","Eğitim kampları"],
      ["Senin oyunun.","Senin takımın.","Sınıftan çık, şehri keşfet. Spor etkinliklerinde ve gezilerde Berlin’in farklı yerlerinden gençlerle tanış.","Etkinlikleri keşfet"]
    ],
    offerTitle:"Şu an neye ihtiyacın var?",
    items:{
      mentoring:["Mentorluk","Okul, gelecek planların ya da Berlin’deki hayatın hakkında konuşmak ister misin? Düzenli buluşmalarda mentorun seni dinler. Hedeflerini birlikte belirlersiniz.","Grubunla sonraki buluşmaları planlar ve gezilerde yeni şeyler denersin.","Sorularına zaman var"],
      schule:["Ders ve sınav desteği","İster kesirler ister metin analizi olsun, zorlandığın ödevi getir. Mentorluk programında 1. sınıftan 13. sınıfa kadar tüm derslerde ücretsiz destek alabilirsin.","Tek başına ya da grupla ders tekrarı yapabilir, BBR, MSA veya Abitur sınavlarına hazırlanabilirsin.","Adım adım"],
      lerncamps:["Tatilde eğitim kampları","Kamplarda okul boyunca eksik kalan konulara odaklanırsın. Öğretmenler, sosyal pedagoglar ve mentorlarla konuları tekrar edebilir ve sınava hazırlanabilirsin.","Spor ve yaratıcı etkinliklere de zaman ayırıyoruz. Bir sonraki kampın tarihini ve kimlerin katılabileceğini öğrenmek için bize yaz.","Tatilde yeni fikirler"],
      freizeit:["Etkinlikler ve eğitim gezileri","Spor yaparken, Berlin’i gezerken veya birlikte yolculuğa çıkarken okulunun dışından insanlarla tanışabilirsin. Bir sonraki buluşma için fikirlerini getir.","Eğitim gezilerinde yeni yerler ve farklı yaşam biçimleri keşfedersin. Planlanan etkinlikleri bize sorabilirsin.","Haydi dışarı!"],
      studium:["Üniversite ve kariyer","Hangi bölüm bana uygun? Başvuru için ne gerekli? Studenten Academia’da üniversite öğrencileriyle tanışabilir ve seminerlerde kariyerini planlayabilirsin.","Berlin’de oda veya paylaşımlı ev ararken de öneriler alabilirsin. Derneğimiz yurt işletmiyor.","Berlin’e hoş geldin"],
      eltern:["Aile danışmanlığı","Çocuğunuzun okul hayatıyla ilgili sorularınız mı var? Öğretmen görüşmesine mi hazırlanıyorsunuz? Mentorlarımız Almanca ve Türkçe danışmanlık sunuyor.","Önceden anlaşarak evde görüşebilir veya okuldaki görüşmeye birlikte gidebiliriz.","Birlikte dinleyelim"],
      leseeulen:["Die Leseeulen","Hangi kitap bana uygun? Die Leseeulen projesinde çocuklar ilgi alanlarına göre kitap keşfeder. Okuma pasaportuyla ne sıklıkta kitap okuduklarını takip edebilirler.","Birlikte kitap okuma geceleri de proje fikirleri arasında. Bilgi almak için bize yazabilirsiniz.","Bir sayfa daha!"]
    },
    inquiry:"Bilgi al",topic:"Bilgi talebi",letter:"Merhaba Academia Berlin,\n\nBu program hakkında daha fazla bilgi almak istiyorum.",dates:"Bir sonraki buluşma ne zaman ve nerede? Nasıl katılabilirim?",
    history:"Academia Berlin e.V. 2012 yılında, çoğunluğu Türkiye kökenli Berlinliler tarafından kuruldu. Bugün Berlin’in her yerinde çocukları ve gençleri deneyimlerini paylaşmak isteyen insanlarla buluşturuyoruz.",
    values:"İster Berlin’e yeni gelmiş ol ister burada büyümüş ol, aramıza hoş geldin. Kökenin, inancın veya ailenin geliri ne olursa olsun birlikte öğrenebilir, etkinliklere yön verebilirsin.",
    transparency:"Dernek ve şeffaflık",joinTitle:"Nasıl katılmak istersin?",
    participate:"Katılmak istiyorum",participateText:"Bize ilgi alanlarını ve hangi semtte etkinlik aradığını yaz. Sana hangi grubun uygun olduğunu da sorabilirsin.",ask:"Mesaj yaz",
    volunteer:"Mentor olmak istiyorum",volunteerText:"Düzenli buluşmalara vaktin var mı? Gençlere derslerinde veya günlük yaşamda destek olmak istiyorsan bize kendinden ve fikirlerinden bahset.",volunteerCta:"Mentorluk için yaz",
    mailStart:"Merhaba Academia Berlin,\n\nKatılmak istiyorum. Bana uygun hangi olanaklar var?",mailVolunteer:"Merhaba Academia Berlin,\n\nGönüllü mentor olmak istiyorum. Sizinle nasıl tanışabilirim?",
    images:"Görseller yapay zekâ ile üretilmiştir",charter:"Tüzük",imprint:"Künye",privacy:"Gizlilik"
  },
  en:{
    skip:"Skip to programmes",home:"Home",offers:"Programmes",about:"About us",contact:"Contact",join:"Get involved",scroll:"Scroll down",
    menu:"Menu",language:"Choose language",prev:"Previous scene",next:"Next scene",top:"Back to top",copy:"Copy email address",copied:"Address copied",manual:"Select and copy the address.",
    scenes:[
      ["Your path.","Your Berlin.","Mentoring, education and activities for young people in Berlin, especially those who have migrated or had to flee their homes.","Explore programmes"],
      ["Your goals.","Your pace.","Exam coming up? At our regular meetups and holiday camps, you can study with people who take time for your questions.","Explore study camps"],
      ["Your game.","Your team.","Get out of the classroom and into the city. Meet young people from across Berlin through sports and group trips.","Explore activities"]
    ],
    offerTitle:"What do you need right now?",
    items:{
      mentoring:["Mentoring","Want to talk to someone about school, your plans or life in Berlin? Meet regularly with a mentor who listens to you. Together you decide what to work towards.","You’ll also be part of a group. Plan your next meetups and try something new on trips together.","Time for your questions"],
      schule:["School & exam support","Stuck on fractions or a writing assignment? Bring it along. Mentoring includes free support in all school subjects for grades 1 to 13.","Work one-to-one or in a group, review class material and prepare for the BBR, MSA or Abitur exams.","Step by step"],
      lerncamps:["Holiday study camps","Make time for topics you missed during the school year. Study for your exams with teachers, social educators and mentors.","There’s time for sports and creative projects too. Ask us about dates and who can join the next camp.","Fresh ideas for the holidays"],
      freizeit:["Activities & trips","Get to know people outside your school through sports, outings around Berlin and group trips. Bring your own ideas for the next meetup.","On educational trips you’ll discover new places and ways of life. Ask us what’s coming up.","Let’s go outside!"],
      studium:["University & careers","What should I study? What goes into an application? At Studenten Academia you can meet other university students and plan your career in workshops.","We can also share tips on finding a room or a flatshare in Berlin. We don’t run student residences ourselves.","Finding your feet in Berlin"],
      eltern:["Support for parents","Questions about your child’s education? Preparing for a meeting with a teacher? Our mentors offer family consultations in German and Turkish.","By arrangement, we can visit you at home or join you at a school meeting.","Listening together"],
      leseeulen:["Die Leseeulen","Which book should I read next? Our reading project helps children find books that match their interests. A reading passport tracks how often they read.","Project ideas include reading nights together. Write to us if you are interested.","One more page!"]
    },
    inquiry:"Ask about this programme",topic:"Enquiry",letter:"Hello Academia Berlin,\n\nI am interested in the following programme and would like to know more.",dates:"When and where is the next meeting? How can I join?",
    history:"In 2012, a group of Berliners, most with family roots in Türkiye, founded Academia Berlin e.V. Today we connect children and young people across Berlin with mentors who share their experience.",
    values:"Whether you’ve just arrived or grew up here, you’re welcome. Everyone can learn with us and help shape our activities, regardless of background, beliefs or family income.",
    transparency:"Association & transparency",joinTitle:"How would you like to get involved?",
    participate:"I’d like to join",participateText:"Tell us what interests you and which neighbourhood you’re looking in. You can also ask us which group might suit you.",ask:"Write to us",
    volunteer:"I’d like to be a mentor",volunteerText:"Have time for regular meetups? If you’d like to help young people with learning or everyday life, tell us a little about yourself and your ideas.",volunteerCta:"Volunteer as a mentor",
    mailStart:"Hello Academia Berlin,\n\nI’d like to join. What options are available for me?",mailVolunteer:"Hello Academia Berlin,\n\nI’m interested in volunteering as a mentor. How can I meet the team?",
    images:"AI-generated illustrative images",charter:"Statutes",imprint:"Legal notice",privacy:"Privacy"
  }
};

Object.assign(content.de,{
  "reports": "Berichte",
  "archive": "Archiv",
  "pages": "Suche",
  "explore": "Alle Angebote ansehen ↗",
  "historyPage": "Verein & Vorstand",
  "reportTitle": "Jahresberichte",
  "retrospect": "Unser Jahr 2024",
  "sector0": "Sekundarstufe I",
  "sector1": "Sekundarstufe II",
  "sector2": "Universität",
  "headline0": "Vom Fußballplatz zum Filmset",
  "headline1": "Vor dem Abitur und darüber hinaus",
  "headline2": "Vom Studium in den Beruf",
  "reportsLink": "Alle Jahresberichte ↗",
  "finances": "Finanzen und Jahresrechnungen ↗",
  "flyers": "Plakatarchiv ↗",
  "blog": "Vereinsblog ↗",
  "details": "Mehr erfahren ↗"
});

Object.assign(content.tr,{
  "reports": "Raporlar",
  "archive": "Arşiv",
  "pages": "Ara (DE)",
  "explore": "Tüm programlar (DE) ↗",
  "historyPage": "Dernek ve yönetim (DE)",
  "reportTitle": "Yıllık raporlar · Almanca",
  "retrospect": "2024 yılına bakış",
  "sector0": "Ortaokul",
  "sector1": "Lise",
  "sector2": "Üniversite",
  "headline0": "Futbol sahasından film setine",
  "headline1": "Abitur öncesi ve sonrası",
  "headline2": "Üniversiteden iş hayatına",
  "reportsLink": "Tüm yıllık raporlar ↗",
  "finances": "Mali raporlar ↗",
  "flyers": "Afiş arşivi ↗",
  "blog": "Dernek blogu ↗",
  "details": "Ayrıntılar (DE) ↗"
});

Object.assign(content.en,{
  "reports": "Reports",
  "archive": "Archive",
  "pages": "Search (DE)",
  "explore": "All programmes (DE) ↗",
  "historyPage": "Team and board (DE)",
  "reportTitle": "Annual reports · German",
  "retrospect": "Our year in 2024",
  "sector0": "Lower secondary",
  "sector1": "Upper secondary",
  "sector2": "University",
  "headline0": "From the football pitch to the film set",
  "headline1": "Before the Abitur and beyond",
  "headline2": "From university to work",
  "reportsLink": "All annual reports ↗",
  "finances": "Financial statements ↗",
  "flyers": "Poster archive ↗",
  "blog": "Association blog ↗",
  "details": "Read more (DE) ↗"
});

Object.assign(content.de,{"lcFind": "Was passt zu mir?"});

Object.assign(content.en,{"lcFind": "Find my activity"});

Object.assign(content.tr,{"lcFind": "Bana ne uygun?"});
Object.assign(content.de,{ideaLabel:'Deine Stimme zählt',ideaHeading:'Was willst du verändern?',ideaBody:'Eine Projektidee, ein Wunsch für deine Freizeit oder etwas, bei dem du Unterstützung brauchst? Erzähl uns davon. Wir möchten mit dir überlegen, was wir gemeinsam realisieren können.',ideaCTA:'Idee oder Bedarf teilen ↗',ideaSticker:'Deine Idee. Unser nächster Schritt.',futureLabel:'Zukunftswegweiser',futureHead:'Wo stehst du gerade?',futureIntro:'Wähle deine aktuelle Lebensphase und entdecke passende Angebote von Academia Berlin.'});
Object.assign(content.en,{ideaLabel:'Your voice matters',ideaHeading:'What would you like to change?',ideaBody:'Have a project idea, a wish for your free time or something you need support with? Tell us about it. Together we can explore what is possible.',ideaCTA:'Share an idea or request (DE) ↗',ideaSticker:'Your idea. Our next step.',futureLabel:'Your future guide',futureHead:'Where are you right now?',futureIntro:'Choose your current stage and discover relevant Academia Berlin activities.'});
Object.assign(content.tr,{ideaLabel:'Sesin önemli',ideaHeading:'Neyi değiştirmek istersin?',ideaBody:'Bir proje fikrin, boş zamanların için bir isteğin veya desteğe ihtiyacın var mı? Bize anlat. Birlikte neler yapabileceğimizi düşünelim.',ideaCTA:'Fikrini veya ihtiyacını paylaş (DE) ↗',ideaSticker:'Senin fikrin. Ortak adımımız.',futureLabel:'Gelecek rehberi',futureHead:'Şu anda hangi aşamadasın?',futureIntro:'Yaşam aşamanı seç ve Academia Berlin’in uygun etkinliklerini keşfet.'});

