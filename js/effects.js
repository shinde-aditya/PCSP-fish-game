// Floating bubbles + confetti + smooth page change (shared by all pages)
export function bubbles(n=22){
  const box=document.getElementById('bubbles');if(!box)return;
  for(let i=0;i<n;i++){const b=document.createElement('i');b.className='bubble';
    const s=8+Math.random()*40;
    b.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;--dx:${Math.random()*80-40}px;animation-duration:${8+Math.random()*12}s;animation-delay:${-Math.random()*15}s`;
    box.appendChild(b);}
}
export function confetti(ms=3000){
  const c=document.getElementById('confetti');if(!c)return;
  const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  const cols=['#ffd23f','#ff6b5b','#12c2b3','#ff8ad8','#fff','#77ccff'];
  const p=Array.from({length:160},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,r:4+Math.random()*7,
    c:cols[Math.random()*cols.length|0],vy:2+Math.random()*4,vx:Math.random()*4-2,a:Math.random()*6}));
  const end=performance.now()+ms;
  (function f(t){x.clearRect(0,0,c.width,c.height);
    p.forEach(o=>{o.y+=o.vy;o.x+=o.vx+Math.sin(o.a+=.08);x.fillStyle=o.c;x.fillRect(o.x,o.y,o.r,o.r*1.6)});
    if(t<end)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})(performance.now());
}
export function goTo(url){document.body.classList.add('leaving');setTimeout(()=>location.href=url,420);}
