/* ====== EDIT ME ====== */
const CONFIG={
 name:"Shreeee🥰", password:"2006", hint:"Hint: It's the year you were born",
 birthday:"", // e.g. "2027-05-14" to show a countdown; leave empty for a greeting
 balloons:["Make your every day brighter 🌞","Always stay strong 😊","Be happy with the people you have, instead of overthinking for others 🍀","Here's to many more birthdays together 🥂"],
 wish:"May all your dreams come true, Shreee 💖",
 bubbles:["Love uu shree","Be happy","Stay strong","Dont overthink","Happy Birthday!","enjoy your day shree💞"],
 letter:"Happy Birthday shreeee🥰🎊🎉! I hope this year brings you joy happiness and people who truly value you.Don't overthink about those who don't care;never let anyone make you question your worth. You are amazing and deserve the best. I hope you have a wonderful day filled with love and laughter. Enjoy your special day to the fullest! 💖🎂, keep choosing happiness and positivity, and remember that you are loved and appreciated. Happy Birthday once again! 🎉🎁",
 memories:[["memory1.jpg"],["memory2.jpg"],["memory3.jpg"],["memory4.jpg"],["memory5.jpg"],["memory6.jpg"]]
};
/* ====================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let ac;function beep(f=500,d=.12,t="sine"){try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(.2,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function float(txt,down,size){const e=document.createElement("span");e.className="fl"+(down?" dn":"");e.textContent=txt;e.style.left=Math.random()*100+"%";e.style.fontSize=(size||14+Math.random()*22)+"px";e.style.animationDuration=(5+Math.random()*5)+"s";$("#fx").appendChild(e);setTimeout(()=>e.remove(),11000)}
setInterval(()=>float(["💖","💗","💕","✨"][Math.floor(Math.random()*4)]),900);
function burst(){for(let i=0;i<40;i++)setTimeout(()=>float(["🎉","💖","✨","🌸"][i%4],true,22),i*40)}
let cur=1;
function go(n){$$(".screen").forEach(s=>s.classList.remove("active"));$("#s"+n).classList.add("active");cur=n;if(n==5)roses();if(n==7)memories();if(n==2)beep(660,.3)}
$$("[data-next]").forEach(b=>b.onclick=()=>go(cur+1));
/* photos with placeholder fallback */
function photo(el,src,label){el.dataset.photo=src;el.dataset.label=label;const i=new Image();i.src=src;i.onload=()=>{el.textContent="";el.appendChild(i)};i.onerror=()=>{el.textContent="📷 Placeholder: "+src}}
$$("[data-photo]").forEach(el=>photo(el,el.dataset.photo,el.dataset.label));
/* 1 lock */
$("#hint").textContent=CONFIG.hint;let code="";
"123456789 0⌫".split("").forEach(k=>{if(k==" "){$("#pad").appendChild(document.createElement("span"));return}
 const b=document.createElement("button");b.textContent=k;b.onclick=()=>{beep(400,.06);
  if(k=="⌫")code=code.slice(0,-1);else if(code.length<4)code+=k;
  $$("#dots i").forEach((d,i)=>d.classList.toggle("on",i<code.length));
  if(code.length==4){if(code==CONFIG.password){$("#lock").textContent="🔓";$("#lock").classList.add("open");beep(880,.4);setTimeout(()=>go(2),900)}
   else{$("#dots").classList.add("shake");beep(150,.3,"square");setTimeout(()=>{$("#dots").classList.remove("shake");code="";$$("#dots i").forEach(d=>d.classList.remove("on"))},450)}}};
 $("#pad").appendChild(b)});
/* 2 welcome */
$("#name").textContent=CONFIG.name;
(function(){const c=$("#countdown");if(!CONFIG.birthday){c.textContent="Today is all about you 🎂";return}
 const t=()=>{const d=new Date(CONFIG.birthday)-new Date();c.textContent=d>0?`${Math.floor(d/864e5)} days to go 🎁`:"It's your special day! 🎉"};t()})();
/* 3 balloons */
let popped=0;const cols=["#ff5c8a","#ffb703","#4cc9f0","#9b5de5"];
CONFIG.balloons.slice(0,4).forEach((m,i)=>{const b=document.createElement("div");b.className="balloon";b.style.background=`radial-gradient(circle at 30% 30%,#fff8,${cols[i]} 60%)`;
 b.onclick=()=>{b.classList.add("pop");beep(220,.15,"square");$("#bmsg").textContent=m;if(++popped==4)$("#b-next").disabled=false};$("#balloons").appendChild(b)});
/* 4 cake */
$("#flame").onclick=()=>{$("#flame").classList.add("out");beep(300,.3);$("#wish").textContent=CONFIG.wish;burst();$("#c-next").classList.remove("hide")};
/* 5 roses */
const bq=$("#bouquet");bq.innerHTML='<div class="stem"></div><div class="wrap"></div>';
[[10,60],[75,20],[140,5],[205,20],[40,110],[110,90],[175,110]].forEach(([x,y],i)=>{const r=document.createElement("span");r.className="rose";r.textContent="🌹";r.style.left=x+"px";r.style.bottom=(120+y)+"px";r.style.animationDelay=i*.3+"s";bq.appendChild(r)});
let rt;function roses(){clearInterval(rt);let i=0;const mk=()=>{const b=document.createElement("div");b.className="bubble";b.textContent=CONFIG.bubbles[i++%CONFIG.bubbles.length];b.style.left=(10+Math.random()*60)+"%";$("#bubbles").appendChild(b);setTimeout(()=>b.remove(),7000);float("🌸",true,24)};mk();rt=setInterval(()=>cur==5?mk():clearInterval(rt),1400)}
/* 6 letter */
$("#ltext").textContent=CONFIG.letter;
$("#env").onclick=()=>{if($("#env").classList.contains("open"))return;$("#env").classList.add("open");$("#l-hint").textContent="";beep(700,.2);setTimeout(()=>$("#l-next").classList.remove("hide"),1400)};
/* 7 memories */
function memories(){const g=$("#grid");g.innerHTML="";CONFIG.memories.forEach(([f,c],i)=>{const d=document.createElement("div");d.className="card";d.style.animationDelay=i*.25+"s";d.innerHTML='<div class="photo"></div><p></p>';$("p",d).textContent=c;photo($(".photo",d),"assets/images/"+f,c);g.appendChild(d)});burst()}
$("#replay").onclick=()=>{popped=0;code="";$$("#dots i").forEach(d=>d.classList.remove("on"));$("#lock").textContent="🔒";$("#lock").classList.remove("open");
 $$(".balloon").forEach(b=>b.classList.remove("pop"));$("#b-next").disabled=true;$("#bmsg").textContent="Tap a balloon…";
 $("#flame").classList.remove("out");$("#c-next").classList.add("hide");$("#wish").textContent="Tap the flame to blow out the candle";
 $("#env").classList.remove("open");$("#l-next").classList.add("hide");$("#l-hint").textContent="Tap the envelope";go(1)};
/* background music: starts on first tap (browsers block autoplay) */
const bgm=$("#bgm");bgm.volume=.6;let musicOn=true;
function startMusic(){if(musicOn&&bgm.paused)bgm.play().catch(()=>{})}
document.addEventListener("pointerdown",startMusic);
$("#mute").onclick=e=>{e.stopPropagation();musicOn=!musicOn;if(musicOn){bgm.play().catch(()=>{})}else bgm.pause();$("#mute").textContent=musicOn?"🔊":"🔇"};
