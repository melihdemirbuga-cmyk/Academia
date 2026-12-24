"use strict";
(() => {
  const view=document.querySelector("#viewer"), cards=[...document.querySelectorAll(".flyer")];
  const switcher=document.querySelector(".viewSwitch");
  switcher.hidden=false;
  const buttons=[...switcher.querySelectorAll("button")];
  buttons.forEach((b,index)=>b.addEventListener("click",()=>{
    document.querySelector(".postergrid").classList.toggle("asList",index===1);
    buttons.forEach(el=>el.setAttribute("aria-pressed",String(el===b)));
  }));
  if(!view.showModal)return;
  const $=s=>view.querySelector(s);
  let group=[], pos=0, startX, startY;
  function display(index) {
    pos=(index+group.length)%group.length;
    const card=group[pos];
    $("#counter").textContent="Plakat "+(pos+1)+" von "+group.length;
    $("#viewerTitle").textContent=card.querySelector("h2").textContent;
    $("#large").src=card.querySelector("img").getAttribute("src");
    $("#viewText").replaceChildren(...[...card.querySelectorAll("small,p")].map(p=>p.cloneNode(true)));
    $("#pdf").href=card.querySelector(".zoomIt").getAttribute("href");
    $("#forward").disabled=$("#backward").disabled=group.length<2;
    $(".viewContent").scrollTop=0;
  }
  function openCard(card){
    group=cards.filter(c=>!c.hidden);
    if(!group.includes(card))group=cards;
    display(group.indexOf(card));
    if(!view.open)view.showModal();
  }
  cards.forEach(card=>card.querySelector(".zoomIt").addEventListener("click",e=>{
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
    e.preventDefault();openCard(card);
  }));
  function jump(){
    const selected=cards.find(c=>c.id===location.hash.slice(1));
    if(selected)openCard(selected);
  }
  window.addEventListener("hashchange",jump);
  jump();
  $("button.dismiss").addEventListener("click",()=>view.close());
  view.addEventListener("click",e=>{if(e.target===view)view.close();});
  $("#forward").addEventListener("click",()=>display(pos+1));
  $("#backward").addEventListener("click",()=>display(pos-1));
  view.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
      e.preventDefault();display(pos+(e.key==="ArrowLeft"?-1:1));
    }
  });
  view.addEventListener("touchstart",e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY;},{passive:true});
  view.addEventListener("touchend",e=>{
    const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)display(pos+(dx<0?1:-1));
  });
})();
