{
const $=i=>document.getElementById(i),root=document.documentElement;
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch{}
$('theme').onclick=()=>{const t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch{}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
{const c=$('net'),g=c.getContext('2d'),mouse={x:-999,y:-999};let W=0,H=0,P=[],on=0;
 const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);if(innerWidth===W&&Math.abs(innerHeight-H)<130&&P.length)return;W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
  P=Array.from({length:Math.min(80,Math.max(26,W*H/15000|0))},()=>({x:Math.random()*W,y:Math.random()*H,a:(Math.random()-.5)*.45,b:(Math.random()-.5)*.45,r:1.6+Math.random()*1.6}))};
 const draw=()=>{const dark=root.dataset.theme==='dark',ink=dark?'126,160,255':'23,71,199';g.clearRect(0,0,W,H);g.lineWidth=1;
  for(let i=0;i<P.length;i++){const p=P[i];if(!calm){p.x+=p.a;p.y+=p.b;if(p.x<0||p.x>W)p.a*=-1;if(p.y<0||p.y>H)p.b*=-1}
   g.fillStyle=`rgba(${ink},.5)`;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();
   for(let k=i+1;k<=P.length;k++){const q=P[k]||mouse,m=k===P.length,l=m?190:135,d=Math.hypot(p.x-q.x,p.y-q.y);if(d<l){g.strokeStyle=`rgba(${m&&dark?'255,194,14':ink},${(1-d/l)*(m?.6:.3)})`;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}}
  on=calm||document.hidden?0:requestAnimationFrame(draw)};
 size();draw();addEventListener('resize',()=>{size();if(!on)draw()});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!on)draw()});
 if(fine)addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});
 if(calm)$('theme').addEventListener('click',draw)}
if($('game')){
const causes={slow:'Inventory waits a long time for its database',stop:'Inventory stopped picking up new orders',pay:'Payments fails every time it handles an order'};
const cases=[
 {is:'slow',at:1,story:'Customers say their orders take longer and longer.',clues:[['Logs','No errors. Inventory writes a line only about every 3 seconds.'],['Queries','Inventory takes about 3 seconds. Payments is normal.'],['Waiting','Messages pile up for Inventory.']],
  why:'Another job kept locking the stock table for 3 seconds at a time.',ai:'It named the right cause in 17 seconds, with high confidence. Then it suggested the wrong fix: refreshing the table statistics instead of ending the job that held the lock.'},
 {is:'pay',at:2,story:'Orders are accepted, but they never finish.',clues:[['Logs','Payments warns: permission denied for table payments.'],['Queries','Normal in every service.'],['Waiting','Messages pile up for Payments.']],
  why:'The database login of Payments was no longer allowed to save payments.',ai:'It named the right cause in 5 seconds, with high confidence, and suggested the right fix.'},
 {is:'stop',at:1,story:'Orders are accepted, but they never finish.',clues:[['Logs','No errors. Inventory says nothing about new orders.'],['Queries','Normal in every service.'],['Kafka readers','Inventory drops from 2 to 1.']],
  why:'The part of Inventory that reads new orders was switched off. The rest kept running.',ai:'It named the right cause in 27 seconds, with high confidence, and suggested the right fix.'}];
const art=['<path d="M8 28 14 10H54L60 28Z" fill="#fff"/><path d="M24 10h10v18H22ZM44 10h10l6 18H46Z" fill="#1747c7"/><path d="M12 28H56V60H12Z" fill="#fff"/><path d="M30 38H44V60H30Z" fill="#0f1b3d"/>','<path d="M8 8H60V60H8Z" fill="#fff"/><path d="M14 14H30V30H14ZM38 14H54V30H38ZM14 38H30V54H14ZM38 38H54V54H38Z" fill="#b9854a"/>','<path d="M14 6H54V62H14Z" fill="#0f1b3d"/><path d="M20 13H48V28H20Z" fill="#bcd0ff"/><path d="M20 35h7v6h-7zM31 35h7v6h-7zM42 35h7v6h-7zM20 47h7v6h-7zM31 47h7v6h-7zM42 47h7v6h-7z" fill="#fff"/>','<path d="M6 32 34 8 62 32Z" fill="#0f1b3d"/><path d="M13 32H55V60H13Z" fill="#fff"/><path d="M28 40H40V60H28Z" fill="#1747c7"/>'];
let n=0;
const show=()=>{const c=cases[n];$('story').textContent=c.story;
 $('line').style.setProperty('--end',12.5+25*c.at-4+'%');
 $('line').innerHTML=['Orders','Inventory','Payments','Done'].map((t,i)=>`<div class="${i===c.at?'stop':''}"><svg viewBox="0 0 68 68">${art[i]}</svg>${t}<small>${i===c.at?'orders wait here':''}</small></div>`).join('')+'<span class="box"></span><span class="box"></span>';
 $('clues').innerHTML=c.clues.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('');
 $('opts').innerHTML=Object.entries(causes).map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('');
 $('opts').hidden=false;document.querySelector('.ask').hidden=false;$('ans').hidden=true};
$('opts').onclick=e=>{const k=e.target.dataset.k;if(!k)return;const c=cases[n],ok=k===c.is;
 $('opts').innerHTML='';document.querySelector('.ask').hidden=true;
 $('ans').innerHTML=`<p><strong>${ok?'You got it.':'Not this time.'}</strong> ${ok?'':causes[c.is]+'. '}${c.why}</p><p><strong>The AI:</strong> ${c.ai}</p><button class="btn full" id="next">${n<2?'Try the next one':'Start again'}</button>`;
 $('ans').hidden=false;$('next').onclick=()=>{n=(n+1)%3;show();$('opts').firstChild.focus({preventScroll:true})};$('next').focus({preventScroll:true})};
show();
}
}
