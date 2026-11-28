import { saveDrawing } from "./firebase.js";
import { bubbles, confetti } from "./effects.js";
bubbles();
const name=sessionStorage.getItem('visitorName'),vid=sessionStorage.getItem('visitorId');
if(!name) location.replace('index.html');
document.getElementById('hello').textContent=`Hi ${name}! Let's decorate your fish`;

const NS='http://www.w3.org/2000/svg';
const svg=document.getElementById('fish'),body=document.getElementById('body'),layer=document.getElementById('shapes');
const SHAPES={
  star:'M0 -20 L6 -6 L20 -6 L9 3 L13 18 L0 9 L-13 18 L-9 3 L-20 -6 L-6 -6Z',
  heart:'M0 12 C-26 -6 -14 -24 0 -10 C14 -24 26 -6 0 12Z',
  circle:'M-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0',
  triangle:'M0 -18 L18 14 L-18 14Z',
  diamond:'M0 -20 L14 0 L0 20 L-14 0Z',
  square:'M-14 -14H14V14H-14Z',
  moon:'M8 -18 A18 18 0 1 0 8 18 A14 14 0 1 1 8 -18Z',
  hexagon:'M-10 -17 H10 L20 0 L10 17 H-10 L-20 0Z'
};
const COLORS=['#ff3b3b','#ff8a00','#ffd23f','#7ed321','#12c2b3','#1e90ff','#7b4dff','#ff4fd8','#ff9ecb','#ffffff','#8b5a2b','#222222'];
let shape='star',color=COLORS[0],step=1;

const sp=document.getElementById('shapePalette'),cp=document.getElementById('colorPalette');
Object.entries(SHAPES).forEach(([k,d],i)=>{
  const b=document.createElement('button');b.className='shape-btn'+(i?'':' selected');b.setAttribute('aria-label',k);
  b.innerHTML=`<svg viewBox="-24 -24 48 48"><path d="${d}" fill="#fff" stroke="#04213f" stroke-width="2"/></svg>`;
  b.onclick=()=>{shape=k;[...sp.children].forEach(c=>c.classList.remove('selected'));b.classList.add('selected')};
  sp.appendChild(b);
});
COLORS.forEach((c,i)=>{
  const b=document.createElement('button');b.className='swatch'+(i?'':' selected');b.style.background=c;b.setAttribute('aria-label','colour '+c);
  b.onclick=()=>{color=c;[...cp.children].forEach(x=>x.classList.remove('selected'));b.classList.add('selected')};
  cp.appendChild(b);
});

function setStep(n){step=n;document.querySelectorAll('.step').forEach(s=>s.classList.toggle('active',+s.dataset.step===n));
  document.getElementById('title').textContent=n===1?'Step 1: Add shapes':'Step 2: Add colours';}
setStep(1);

function point(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse());}

svg.addEventListener('click',e=>{
  if(step===1){
    const p=point(e);if(!body.isPointInFill(p))return;
    const size=+document.getElementById('size').value;
    const g=document.createElementNS(NS,'g');g.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${size})`);
    const path=document.createElementNS(NS,'path');
    path.setAttribute('d',SHAPES[shape]);path.setAttribute('fill','#ffffff');path.setAttribute('stroke','#04213f');
    path.setAttribute('stroke-width','2');path.setAttribute('stroke-linejoin','round');path.setAttribute('class','paint pop');
    path.style.transformBox='fill-box';path.style.transformOrigin='center';
    g.appendChild(path);layer.appendChild(g);
  }else{
    const t=e.target.closest('.paint');if(t)t.setAttribute('fill',color);
  }
});

document.getElementById('undo').onclick=()=>layer.lastChild&&layer.removeChild(layer.lastChild);
document.getElementById('clear').onclick=()=>layer.replaceChildren();
document.getElementById('next').onclick=()=>setStep(2);
document.getElementById('back').onclick=()=>setStep(1);

document.getElementById('submit').onclick=async e=>{
  const btn=e.target;btn.disabled=true;
  const clone=svg.cloneNode(true);clone.removeAttribute('id');clone.removeAttribute('class');
  clone.querySelectorAll('[class]').forEach(n=>n.removeAttribute('class'));
  clone.querySelectorAll('[style]').forEach(n=>n.removeAttribute('style'));
  const text=new XMLSerializer().serializeToString(clone);
  try{
    await saveDrawing(vid,name,text);
    document.getElementById('done').classList.add('show');confetti(4000);
  }catch(x){alert('Could not send. Please try again.');btn.disabled=false;console.error(x);}
};
document.getElementById('again').onclick=()=>location.reload();
