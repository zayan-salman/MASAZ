const $=s=>document.querySelectorAll(s);
const pages=['home','about','services','portfolio','contact'];
function route(h){
  h=pages.includes(h)?h:'home';
  $('.page').forEach(p=>p.classList.toggle('on',p.id===h));
  $('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+h));
  scrollTo(0,0);
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const h=a.getAttribute('href').slice(1);route(h);try{history.pushState(null,'','#'+h)}catch(x){}});
addEventListener('popstate',()=>route(location.hash.slice(1)));
route(location.hash.slice(1));
addEventListener('load',()=>setTimeout(()=>document.getElementById('intro').classList.add('go'),1700));
setTimeout(()=>document.getElementById('intro').classList.add('go'),4000);

const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('.img').forEach(d=>{if(d.firstElementChild)return;const t=d.textContent.toLowerCase();
 const ic=[['pos','🧾'],['school','🎓'],['restaurant','🍽️'],['shop','🛍️'],['meeting','🤝'],['design','🎨'],['coding','💻'],['launch','🚀'],['team','👥'],['client','💼'],['software','⚙️']].find(x=>t.includes(x[0]));
 d.innerHTML=`<div class="art"><i></i><i></i><i></i><b>${ic?ic[1]:'🌐'}</b><u></u><u></u></div>`});
$('.t').forEach(t=>t.innerHTML=t.textContent.split(' ').map(w=>'<span class="w">'+[...w].map(c=>'<span class="l">'+c+'</span>').join('')+'</span>').join(' '));
const cl=v=>Math.max(0,Math.min(1,v));
function reveal(){
 $('.page.on .s').forEach((s,n)=>{
  const r=s.getBoundingClientRect(),lead=n?innerHeight*.6:0;
  const done=still||(!n&&s.closest('.page').id!=='home');
  const p=done?1:cl((lead-r.top)/(r.height-innerHeight+lead));
  const L=s.querySelectorAll('.l');
  L.forEach((e,i)=>{const k=cl(p/.65*L.length+1-i),d=1-k;
   e.style.opacity=k;e.style.transform=`translate(${d*(i%2?80:-80)}px,${d*(i%3-1)*220}px) rotate(${d*(i%2?70:-70)}deg) scale(${1+d*2})`});
  const f=s.querySelector('.pin>.f');
  if(f)f.style.opacity=n&&!done?cl(p*4-1.5):1;
  const C=s.querySelectorAll('article');
  C.forEach((c,i)=>{if(still)return;const k=cl(p*C.length/.9-i+.8),over=cl(p*C.length/.9-i-.2);
   c.style.transform=`translateY(${(1-k)*100}vh) rotate(${(1-k)*(i%2?9:-9)}deg) scale(${1-over*.07})`;c.style.filter=`brightness(${1-over*.5})`});
 });
}
document.getElementById('f').onsubmit=e=>{
  e.preventDefault();const d=new FormData(e.target);
  open('https://wa.me/923148902098?text='+encodeURIComponent(`Assalam o Alaikum, I am ${d.get('n')}.\nService: ${d.get('s')}\n${d.get('m')}`),'_blank');
};

let draw=()=>{};
try{
  const R=new THREE.WebGLRenderer({canvas:document.getElementById('bg'),antialias:true,alpha:true});
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,1,.1,100);
  const size=()=>{R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};
  addEventListener('resize',size);size();
  const knot=new THREE.Mesh(new THREE.IcosahedronGeometry(2,1),new THREE.MeshStandardMaterial({color:0xd4a537,metalness:.7,roughness:.25,wireframe:true}));
  S.add(knot);const ring=new THREE.Mesh(new THREE.TorusGeometry(3,.04,12,120),new THREE.MeshBasicMaterial({color:0xd4a537}));knot.add(ring);ring.rotation.x=1.2;
  const light=new THREE.PointLight(0xffe3a1,2);light.position.set(5,4,6);S.add(light,new THREE.AmbientLight(0x5a4a20,.8));
  const pts=[];for(let i=0;i<3600;i++)pts.push((Math.random()-.5)*40);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  const stars=new THREE.Points(g,new THREE.PointsMaterial({color:0xf7dc8b,size:.05}));S.add(stars);
  let y=0;
  draw=t=>{
    y+=(scrollY-y)*.08;
    const k=y/innerHeight,wide=innerWidth>800;
    knot.position.set((wide?3.5:1)*Math.sin(k*.9),0,-(wide?1:4));
    knot.rotation.set(k*2,k*3+(still?0:t*.0003),0);
    stars.rotation.y=k*.4;C.position.z=6+Math.sin(k*1.5);
    R.render(S,C);
  };
}catch(e){console.warn('3D not available',e)}
(function loop(t=0){reveal();draw(t);requestAnimationFrame(loop)})();

// Real photos from pexels.com
const links={
  website:'https://images.pexels.com/photos/574077/pexels-photo-574077.jpeg?auto=compress&cs=tinysrgb&w=800',
  pos:'https://images.pexels.com/photos/3570244/pexels-photo-3570244.jpeg?auto=compress&cs=tinysrgb&w=800',
  school:'https://images.pexels.com/photos/7096/people-woman-coffee-meeting.jpg?auto=compress&cs=tinysrgb&w=800',
  software:'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
  listen:'https://images.pexels.com/photos/8190830/pexels-photo-8190830.jpeg?auto=compress&cs=tinysrgb&w=800',
  design:'https://images.pexels.com/photos/3184319/pexels-photo-3184319.jpeg?auto=compress&cs=tinysrgb&w=800',
  build:'https://images.pexels.com/photos/5474295/pexels-photo-5474295.jpeg?auto=compress&cs=tinysrgb&w=800',
  launch:'https://images.pexels.com/photos/3182822/pexels-photo-3182822.jpeg?auto=compress&cs=tinysrgb&w=800',
  clarity:'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800',
  style:'https://images.pexels.com/photos/6147023/pexels-photo-6147023.jpeg?auto=compress&cs=tinysrgb&w=800',
  useful:'https://images.pexels.com/photos/8422728/pexels-photo-8422728.jpeg?auto=compress&cs=tinysrgb&w=800',
  restaurant:'https://images.pexels.com/photos/12935047/pexels-photo-12935047.jpeg?auto=compress&cs=tinysrgb&w=800',
  shop:'https://images.pexels.com/photos/8475161/pexels-photo-8475161.jpeg?auto=compress&cs=tinysrgb&w=800',
  classroom:'https://images.pexels.com/photos/7097/people-coffee-tea-meeting.jpg?auto=compress&cs=tinysrgb&w=800',
  brand:'https://images.pexels.com/photos/7439138/pexels-photo-7439138.jpeg?auto=compress&cs=tinysrgb&w=800'
};
const photos={'Business websites':'website','POS systems':'pos','School software':'school','Custom software':'software','1. We listen':'listen','2. We design':'design','3. We build':'build','4. We launch':'launch','Clarity':'clarity','Design':'style','Usefulness':'useful','Restaurants':'restaurant','Shops':'shop','Schools':'classroom','Personal brands':'brand'};
document.querySelectorAll('article').forEach(a=>{
  const name=photos[a.querySelector('h4').textContent], box=a.querySelector('.img');
  if(!name)return;
  const img=new Image();
  img.alt=a.querySelector('h4').textContent;
  img.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:sepia(.25) contrast(1.05) brightness(.9)';
  img.onload=()=>{box.style.position='relative';box.replaceChildren(img,...box.querySelectorAll(".bill"))};
  img.src=links[name];
});

// Sample tax bill on business photos (Sindh rates, check before real use)
const bills={'Restaurants':[['Cash tax 15%',.15],['Card tax 8%',.08]],'Shops':[['GST 18%',.18]],'POS systems':[['GST 18%',.18]]};
document.querySelectorAll('article').forEach(a=>{
  const taxes=bills[a.querySelector('h4').textContent], box=a.querySelector('.img');
  if(!taxes)return;
  const rows=taxes.map(([label,r])=>`${label}: Rs ${1000*r}<br><b>Total: Rs ${1000+1000*r}</b>`).join('<br>');
  const bill=document.createElement('div');
  bill.className='bill';
  bill.innerHTML=`Sample bill: Rs 1000<br>${rows}`;
  bill.style.cssText='position:absolute;right:10px;bottom:10px;z-index:1;background:#070706e6;border:1px solid #d4a537;border-radius:12px;padding:.5rem .8rem;color:#f7dc8b;font-size:.8rem;line-height:1.5;text-align:left';
  box.style.position='relative';
  box.appendChild(bill);
});
