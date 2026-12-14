const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
menuButton.addEventListener('click', () => {
  const opening = mobileNav.hidden;
  mobileNav.hidden = !opening;
  menuButton.setAttribute('aria-expanded', String(opening));
  menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));

const projects = {
 course:{title:'Course Registration System',category:'JAVA APPLICATION',description:'I built a Java application to manage student enrolment in courses.',tags:['Java','Course registration']},
 adsite:{title:'ADNOV Website',category:'AGENCY WEBSITE',description:'I designed and built ADNOV’s public website to introduce the agency and its creative and digital marketing services to potential clients.',tags:['Web design','Vite','Development']},
 trend:{title:'Real-Time Trend Detection',category:'DATA ANALYSIS',description:'This project tracks changes in incoming data to identify emerging trends as they happen.',tags:['Real-time data','Trend analysis']},
 movie:{title:'Movie Recommendation System',category:'DATA SCIENCE',description:'I used Kafka and Spark to process data for movie recommendations and Streamlit to display suggestions in a web interface.',tags:['Kafka','Spark','Streamlit']},

  pranah: {title:'PRANAH Dental Clinic', category:'WEB EXPERIENCE · BOOKING SYSTEM', description:'A responsive dental clinic website with appointment booking, daily OP tickets, email alerts, and an admin dashboard. Designed to make the patient journey simple and clear.', tags:['React','Supabase','Appointment booking','Admin dashboard']},
  adnov: {title:'ADNOV Manager', category:'PRODUCT DESIGN · WEB APPLICATION', description:'A client content management dashboard that helps organise weekly schedules, track posts, manage rescheduling, and prepare reports for ADNOV.', tags:['Dashboard','Supabase','Scheduling','Content management']},
  wedding: {title:'A digital love story', category:'INTERACTIVE WEBSITE · DESIGN', description:'An interactive wedding invitation for Alen and Sijamol, bringing the celebration online with animations, a countdown, maps, and multimedia.', tags:['React','Animation','Responsive design'], link:'https://alen-sijamol.vercel.app'},
  parking: {title:'Smart Parking System', category:'PROGRAMMING · PROBLEM SOLVING', description:'A C-based parking management system for managing parking slots and vehicle records. A practical exploration of programming fundamentals and real-world problem solving.', tags:['C','File handling','System design']}
};
const dialog = document.querySelector('.project-dialog');
function openProject(id) {
  const item = projects[id];
  if (!item) return;
  dialog.querySelector('#dialog-title').textContent = item.title;
  dialog.querySelector('.dialog-category').textContent = item.category;
  dialog.querySelector('.dialog-description').textContent = item.description;
  const tags = dialog.querySelector('.dialog-tags');
  tags.replaceChildren(...item.tags.map(tag => {const el = document.createElement('span'); el.textContent = tag; return el;}));
  const link = dialog.querySelector('.dialog-link');
  link.hidden = !item.link;
  if (item.link) link.href = item.link;
  dialog.showModal();
}
document.querySelectorAll('.project-visual').forEach(visual => {
  visual.addEventListener('click', () => openProject(visual.closest('[data-project]').dataset.project));
  if (!reducedMotion && window.matchMedia('(hover: hover)').matches) {
    visual.addEventListener('pointermove', e => {
      const r = visual.getBoundingClientRect();
      const dx = (e.clientX-r.left)/r.width-.5, dy = (e.clientY-r.top)/r.height-.5;
      visual.style.transform = `perspective(1000px) rotateX(${-dy*3.4}deg) rotateY(${dx*3.4}deg)`;
    });
    visual.addEventListener('pointerleave', () => visual.style.transform = '');
  }
});
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.open)));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

if ('IntersectionObserver' in window && !reducedMotion) {
  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

const intro=document.querySelector('#intro'), word=intro.lastElementChild
function finishIntro(){intro.remove();document.body.classList.add('entered')}
if(reducedMotion||location.hash) finishIntro()
else {
 const slots=Array.from('ASHIQ S  ',(letter,i)=>{
 const el=document.createElement('span')
 el.textContent=letter
 word.append(el)
 const angle=(i%2?1:-1)*(120+i*30)
 el.animate([{opacity:0,transform:'translate('+((3-i)*.99)+'em,.72em) rotate('+angle+'deg) scale(.18)'},{opacity:1,transform:'translate('+((3-i)*.48)+'em,-.36em) rotate('+(-angle*.35)+'deg)',offset:.56},{opacity:1,transform:'none'}],{delay:2020+i*280,duration:840,fill:'both',easing:'ease-out'})
 return el
 })
 Array.from('PORTFOLIO').forEach((letter,i)=>setTimeout(()=>{
 slots[i].textContent=letter
 slots[i].animate([{filter:'blur(5px)',transform:'rotateX(75deg)'},{filter:'none',transform:'none'}],{duration:170})
 },6750+145*i))
 setTimeout(finishIntro,8610)
}
const c=document.querySelector('#portrait'),g=c.getContext('2d'),tmp=document.createElement('canvas'),t=tmp.getContext('2d')
tmp.width=440;tmp.height=490
let dots=[],mx=-999,my=-999,begin=performance.now()+(intro.isConnected?9420:0)
function sample(photo){
 t.fillStyle='black';t.fillRect(0,0,440,490)
 t.save()
 t.scale(8,8);t.translate(-145+54.5,-50)
 t.clip(new Path2D("M102 66 Q103 56 113 55 Q119 51 127 56 Q140 61 133 76 L133 83 L130 91 L139 100 L153 106 L155 115 H80 L87 105 L101 99 L110 93 L106 85 L102 82 L103 76 L106 75 Z"))
 t.drawImage(photo,0,0,220,252)
 t.restore()
 let data=t.getImageData(0,0,440,490).data;dots=[]
 for(let y=0;y<490;y+=2)for(let x=0;x<440;x+=2){
 let i=(y*440+x)*4,l=Math.min(1,Math.max(0,(data[i]*.3+data[i+1]*.6+data[i+2]*.1-18)/150)),r=Math.hypot((x-220)/220,(y-245)/270)
 if(l>.08&&Math.random()<Math.min(1,(1.1-r)*5)*Math.pow(l,.25))dots.push([x-220,y-245,l,Math.random()-.5,Math.random()-.5,90*(1-r)+l*30])
 }
}
const im=new Image()
im.onload=()=>{sample(im);begin=Math.max(begin,performance.now())}
im.src="portrait.webp"
c.onpointermove=e=>{mx=e.offsetX;my=e.offsetY};c.onpointerleave=()=>mx=my=-999
function render(now){
 let w=c.clientWidth,h=c.clientHeight;if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 if(scrollY<h && (reducedMotion||now>=begin)){
 let a=reducedMotion?0:Math.min(1,Math.max(0,1-(now-begin)/2300))**2+Math.min(1,scrollY/h*2),s=Math.min(w/415,h/480),angle=reducedMotion?0:Math.sin(now/1700)*.16+(mx<0?0:(mx/w-.5)*.42)
 g.clearRect(0,0,w,h);g.fillStyle='white'
 for(let [x,y,l,u,v,z] of dots){
 let k=s*700/(750-z*Math.cos(angle)+x*Math.sin(angle)),X=w/2+(x*Math.cos(angle)+z*Math.sin(angle))*k+a*u*w*2,Y=h*.43+y*k+a*v*h*2,d=Math.hypot(X-mx,Y-my)
 if(d<75&&!reducedMotion){X+=(X-mx)*(75-d)/32;Y+=(Y-my)*(75-d)/32}
 g.globalAlpha=l*.85;g.fillRect(X+u,Y+v,s*1.85,s*1.85)
 }}
 requestAnimationFrame(render)
}
requestAnimationFrame(render)
const game=document.querySelector('#game'),b=game.getContext('2d'),start=document.querySelector('#start')
let paddle=400,blocks,x,y,vx,vy,active=false
game.onpointermove=e=>paddle=e.offsetX*800/game.clientWidth
window.addEventListener('keydown',e=>{if(active&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();paddle+=e.key==='ArrowLeft'?-35:35}})
function reset(){
 t.clearRect(0,0,440,490);t.font='900 100px Arial';t.fillStyle='white';t.textAlign='center';t.fillText('BUILD',220,105)
 blocks=[];for(let i=0;i<440;i+=7)for(let j=20;j<110;j+=7)if(t.getImageData(i,j,1,1).data[3])blocks.push([70+i*1.5,j*1.5])
 x=paddle=400;y=280;vx=3;vy=-4
}
function tick(){
 paddle=Math.max(70,Math.min(730,paddle))
 if(active){
 x+=vx;y+=vy;if(x<6||x>794)vx*=-1;if(y<6)vy=Math.abs(vy)
 if(y>=310&&y<320&&vy>0&&Math.abs(x-paddle)<75){vy=-4;vx=(x-paddle)/15}
 let n=blocks.findIndex(([i,j])=>Math.hypot(i-x,j-y)<11)
 if(n>=0){blocks.splice(n,1);vy*=-1}
 if(y>340||!blocks.length){active=false;start.textContent=blocks.length?'Try again':'You won · Play again'}
 }
 b.clearRect(0,0,800,340);b.fillStyle='white';for(let [i,j] of blocks)b.fillRect(i,j,7,7)
 b.fillStyle='#ff4233';b.fillRect(paddle-70,316,140,8);b.beginPath();b.arc(x,y,6,0,7);b.fill()
}
reset();tick();start.onclick=()=>{reset();active=true;start.textContent='Restart'};setInterval(()=>{if(active)tick()},16)
