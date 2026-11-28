import { watchNewDrawings, markShown } from "./firebase.js";
import { bubbles, confetti } from "./effects.js";
bubbles(30);

const SHOW_MS=10000; // how long each drawing stays on the big screen
const idle=document.getElementById('idle'),show=document.getElementById('show');
const art=document.getElementById('art'),who=document.getElementById('who');
const queue=[],seen=new Set();let busy=false;

new QRCode(document.getElementById('qr'),{text:new URL('index.html',location.href).href,width:230,height:230});

['🐟','🐠','🐡','🦈','🐙','🦀'].forEach((f,i)=>{
  const s=document.createElement('span');s.className='swimmer';s.textContent=f;
  s.style.cssText=`top:${8+i*14}%;animation-duration:${18+i*5}s;animation-delay:${-i*6}s`;idle.before(s);
});

watchNewDrawings(list=>{
  list.forEach(d=>{if(!seen.has(d.id)){seen.add(d.id);queue.push(d);}});
  next();
});

function next(){
  if(busy)return;
  const d=queue.shift();if(!d)return;
  busy=true;
  markShown(d.id).catch(console.error);
  // <img> keeps visitor-made SVG safe (scripts never run inside images)
  art.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(d.svg);
  who.textContent=`${d.name}'s fish`;
  art.classList.remove('out');void art.offsetWidth;
  idle.classList.add('hidden');show.classList.add('on');
  const fg=document.querySelector('.timer .fg');fg.style.animation='none';void fg.getBoundingClientRect();fg.style.animation='';
  let s=SHOW_MS/1000;const num=document.getElementById('sec');num.textContent=s;
  const iv=setInterval(()=>num.textContent=--s,1000);
  setTimeout(()=>confetti(3500),700);
  setTimeout(()=>art.classList.add('out'),SHOW_MS-800);
  setTimeout(()=>{clearInterval(iv);show.classList.remove('on');idle.classList.remove('hidden');busy=false;setTimeout(next,600);},SHOW_MS);
}
