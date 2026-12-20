const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const get=k=>{try{return localStorage.getItem('sj-'+k)}catch{}},save=(k,v)=>{try{localStorage.setItem('sj-'+k,v)}catch{}};
let en=get('pine-lang')==='en', dark=get('pine-mode')==='dark',photos=[],current=0;
const t=(a,b)=>en?b:a, tr=a=>a[+en], num=i=>String(i+1).padStart(2,'0'), src=k=>'assets/'+k+(k.endsWith('.png')?'':'.webp');
const paths={
laptop:'M4 16V5h16v11M2 16h20l-1 3H3zM10 16h4',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',arrow:'M4 12h16m-6-6 6 6-6 6',up:'M6 18 18 6M6 6h12v12',down:'M12 3v16m-6-6 6 6 6-6',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',back:'M21 12H4l6-6M4 12l6 6',
moon:'M21 14A9.4 9.4 0 0 1 10 3 9 9 0 1 0 21 14Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M18 18l1 1M5 19l1-1M18 6l1-1',close:'M5 5l14 14M19 5 5 19',menu:'M3 6h18M3 12h18M3 18h18',plus:'M12 4v16M4 12h16',mail:'M3 5h18v14H3zM3 6l9 7 9-7',
github:'M9 21.6V18c-3 .8-3.8-1.4-3.8-1.4-.5-1.2-1.2-1.6-1.2-1.6M15 21.6v-3.2q0-1.5-.9-2.2c3-.4 5.9-1.4 5.9-6a4.9 4.9 0 0 0-1.4-3.5 4.5 4.5 0 0 0-.1-3.5c-1.4-.4-3.7 1.1-3.7 1.1a12 12 0 0 0-5.6 0S6.8 2.8 5.5 3.2a4.5 4.5 0 0 0-.1 3.5A4.9 4.9 0 0 0 4 10.2c0 4.6 2.8 5.6 5.9 6Q9 17 9 18',
cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
tool:'M10 6a5 5 0 0 0 6 6l5-5-4 1-2-2 1-4a5 5 0 0 0-6 4ZM11 10 3 18a2 2 0 0 0 3 3l8-8',
axis:'M12 3v10l8 5M4 18l8-5M9 5l3-3 3 3M4 14l-1 5 5 1m8 0 5-1-1-5'};
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const github='https://github.com/seonghyunji',email='yy1526ach@hanyang.ac.kr';
const label=x=>`<div class="eyebrow">${x}</div>`;
const btn=(key,name,hint,cls='')=>`<button class="ib ${cls}" data-act="${key}" aria-label="${hint}" title="${hint}">${icon(name)}</button>`;
const cv=()=>`<a class="cta outline" download="SeongHyun_Ji_CV.pdf" href="SeongHyun_Ji_CV.pdf?v=11">${icon('download')}${t('영문 CV','Download CV')}</a>`;
const git=()=>`<a class="ib git" aria-label="GitHub" title="GitHub" href="${github}" target="_blank" rel="noopener">${icon('github')}</a>`;
const date=p=>p.date+(p.ongoing?t(' 현재',' Present'):'');
const shot=(photo,j)=>`<button class="shot" aria-label="${photo[1+Number(en)]}" data-photo="${j}"><span class="frame" data-file="${photo[0]}"><img loading="lazy" src="${src(photo[0])}" alt="${photo[1+Number(en)]}">${icon('plus')}</span><span>${photo[1+Number(en)]}</span></button>`;
function gallery(items,sw){
 let first=photos.length;photos.push(...items);
 if(sw)return `<div class="compare">${shot(items[0],first)}<div class="filters">${items.map((a,i)=>`<button data-switch="${first+i}" aria-pressed="${!i}">${a[+en+1]}</button>`).join('')}</div></div>`;
 return `<div class="gallery g${items.length}">${items.map((a,i)=>shot(a,first+i)).join('')}</div>`;
}
const clipURL=k=>'assets/'+k+'.mp4';
function demos(clips){
 const style=clips.some(([key])=>!key)?' paired':clips.length===3?' triple':'';
 return `<div class="demos${style}">`+clips.map(([key,poster,ko,eng,withSound=false])=>{
  if(!key){const photo=[poster,ko,eng];return shot(photo,photos.push(photo)-1)}
  return `<figure><video controls${withSound?'':' muted'} playsinline preload="none" data-clip="${key}" poster="${src(poster)}" aria-label="${t(ko,eng)}" src="${clipURL(key)}"></video><figcaption>${t(ko,eng)}</figcaption></figure>`;
 }).join('')+'</div>';
}
function projectSection(id,[heading,copy,images,sw,clips,extra]){
 const media=(images.length?gallery(images,sw):'')+(clips?demos(clips):'');
 const groups=extra?[].concat(extra):[];
 const more=groups.map(({title,images,clips})=>
  `<details class="more-photos"><summary>${tr(title)}</summary>${images?gallery(images):''}${clips?demos(clips):''}</details>`
 ).join('');
 return `<section data-project="${id}"><h2>${tr(heading)}</h2><p>${tr(copy)}</p>${media}${more}</section>`;
}
function article(p){
 photos=[];let i=projects.indexOf(p),next=projects[i+1];document.title=tr(p.title)+' · SeongHyun Ji';
 $('main').innerHTML=`<article class="detail wrap"><a class="back" href="#projects">${icon('back')}${t('프로젝트 목록','Projects')}</a>
 ${label(date(p))}<h1>${tr(p.title)}</h1>
 <p class="lead">${tr(p.lead)}</p><div class="responsibility"><b>${t('담당한 일','My role')}</b>${tr(p.role)}</div>
 ${p.introPhoto?gallery([p.introPhoto]):''}
 ${p.sections.map(section=>projectSection(p.id,section)).join('')}
 ${p.disclosure?`<p class="disclosure">${tr(p.disclosure)}</p>`:''}
 <a class="next-project" href="${next?"#work/"+next.id:"#projects"}"><small>${next?t('다음 프로젝트','Next project'):t('목록으로','Back to')}</small><strong>${next?tr(next.title):t("전체 프로젝트","All projects")}</strong>${icon('arrow')}</a></article>`;
}
function find(){
 let d=$('#finder');d.innerHTML=`<div class="searchline">${icon('search')}<input aria-label="${t('검색','Search')}" placeholder="${t('프로젝트 검색','Search projects')}" autofocus>${btn('close','close',t('닫기','Close'))}</div><div class="results"></div>`;
 let input=d.querySelector('input');
 input.oninput=()=>{let q=input.value.toLowerCase().trim();$('.results').innerHTML=projects.filter(x=>(JSON.stringify(x)+' '+(x.menu||[]).join(' ')).toLowerCase().includes(q)).map(x=>`<a href="#work/${x.id}"><span>${tr(x.title)}</span>${icon('up')}</a>`).join('')||`<p>${t('검색 결과가 없습니다.','No matches found.')}</p>`};
 input.onkeydown=e=>{if(e.key==='Enter')$('.results a')?.click()};input.oninput();d.showModal();input.focus();
}
function show(j){
 current=(j+photos.length)%photos.length;let [name,k,e]=photos[current],d=$('#viewer');
 if(!d.open){d.innerHTML=`<div class="viewbar"><span></span>${btn('close','close',t('닫기','Close'))}</div><img><div class="viewbar">${btn('prev','back',t('이전','Previous'))}<p></p>${btn('next','arrow',t('다음','Next'))}</div>`;d.showModal()}
 d.querySelectorAll('[data-act=prev],[data-act=next]').forEach(el=>el.hidden=photos.length===1);d.querySelector('img').src=src(name);d.querySelector('img').alt=d.querySelector('p').textContent=t(k,e);d.querySelector('span').textContent=(current+1)+' / '+photos.length;
}
function chromeUI(){
 document.documentElement.lang=t('ko','en');
 document.documentElement.dataset.mode=dark?'dark':'light';
 $('header').innerHTML=`<div class="wrap bar">
  <a class="brand" href="#profile">SeongHyun Ji</a>
  <nav id="navigation" aria-label="${t('주요 메뉴','Main menu')}">
   <a href="#about">About</a><a href="#projects">Work</a><a href="#resume">Resume</a><a href="#contact">Contact</a>
  </nav>
  <button class="lang" data-act="lang" aria-label="${t('Switch to English','한국어로 전환')}">${t('EN','KO')}</button>
  ${btn('mode',dark?'sun':'moon',t('테마 변경','Change theme'))}
  <button class="mobile ib" aria-expanded="false" aria-controls="navigation" data-act="menu" aria-label="${t('메뉴','Menu')}">${icon('menu')}</button>
 </div><div class="shade" data-act="dismiss"></div>`;
 $('footer').innerHTML=`<div class="wrap bottom"><span>© SeongHyun Ji</span><a href="#profile">${t('맨 위로','Back to top')} ↑</a></div>`;
}
function work(p){
 const files=Array.isArray(p.cover)?p.cover:[p.cover];
 const cover=files.map(k=>`<img src="${src(k)}" loading="lazy" alt="">`).join('');
 return `<a class="work w-${p.id}" href="#work/${p.id}"><div class="photo">${cover}</div>
 <div class="work-info"><time>${date(p)}</time><h3>${tr(p.title)} ${icon('up')}</h3><p>${tr(p.summary)}</p></div></a>`;
}
function home(){
 const rows=items=>`<dl>${items.map(([when,what])=>`<div><dt>${when}</dt><dd>${what}</dd></div>`).join('')}</dl>`;
 $('main').innerHTML=`
 <section class="major" id="profile"><div class="wrap hero">
  <div class="identity"><div class="kicker">Project Portfolio</div>
   <h1>SeongHyun Ji<span>Robotics<br>Engineering</span></h1>
   <p>${t('한양대학교 ERICA 로봇공학과 지성현입니다. <br>휴머노이드와 로봇팔, 그리퍼를 설계하고 제작합니다.','I study robotics at Hanyang University ERICA. I design and build humanoid robots, robotic arms and grippers.')}</p>
  </div><img class="portrait" src="${src('portrait')}" alt="${t('지성현','SeongHyun Ji')}" width="240" height="300">
 </div></section>
 <section class="major" id="about"><div class="wrap split"><h2>About</h2>
  <div class="bio">
   <p>${t('휴머노이드가 걷거나 협동로봇이 물체를 집을 때, 모터의 위치와 관절 구조에 따라 움직임이 어떻게 달라지는지에 관심이 있습니다.','I’m interested in how motor placement and joint geometry shape the way robots move, especially how humanoids walk and how collaborative robots grasp and move objects.')}</p>
   <p>${t('1.3 m 휴머노이드의 전신 기구를 설계하고 팀원들과 함께 조립했습니다. 지금은 알루미늄 프레임과 2자유도 발목을 적용한 후속 모델의 하체를 조립하고 있습니다.','I designed the mechanical structure of a 1.3 m humanoid and helped assemble it with my team. I’m now assembling the lower body of its successor, with a machined aluminum frame and a two-axis ankle.')}</p>
   <section id="skills" aria-labelledby="skills-title">
    <h3 id="skills-title">${icon('laptop')}Skills &amp; Techniques</h3>
    <ul>
     <li>SolidWorks, Fusion 360, AutoCAD</li>
     <li>SolidWorks URDF Exporter <span>${t('관절 및 회전축 설정','Joint and axis setup')}</span></li>
     <li>ROS 2 Humble</li>
     <li>${t('3D 프린팅','3D printing')}</li>
     <li>${t('레이저 커팅','Laser cutting')} <span>${t('아크릴 부품 제작','Acrylic parts')}</span></li>
     <li>${t('CNC 가공 외주 의뢰','Ordering CNC-machined parts from suppliers')}</li>
     <li>${t('기구 조립, 배선 및 납땜','Mechanical assembly, wiring and soldering')}</li>
    </ul>
   </section>
  </div>
 </div></section>
 <section class="major" id="projects"><div class="wrap">
  <div class="section-head"><h2>Featured work</h2><button class="search-projects" data-act="search" aria-label="${t('프로젝트 검색','Search projects')}">${projects.length} Projects ${icon('search')}</button></div>
  <div class="works">${projects.map(work).join('')}</div>
 </div></section>
 <section class="major" id="resume"><div class="wrap split">
  <div><h2>Resume</h2>${cv()}</div>
  <div class="history">
   <h3>${t('학력','Education')}</h3>
   ${rows([['2022.03 – 2028.02',t('한양대학교 ERICA 로봇공학과 학사 과정 · 졸업 예정','B.S. in Robotics Engineering, Hanyang University ERICA (expected)')]])}
   <div id="awards"><h3>${t('팀 수상','Team awards')}</h3>
   ${rows([['2026.07',t('ICROS IDEA 경진대회 우수상','ICROS IDEA Competition · Excellence Award')],['2026.02',t('Korea RoboCup Open 휴머노이드 축구 Adult Size 2위','Korea RoboCup Open · Humanoid Soccer, Adult Size · 2nd place')],['2025.11',t('SHARE Challenge 최우수상','SHARE Challenge · Top Excellence Award')]])}
   <h3>${t('로봇공학과 학생회','Robotics Engineering Student Council')}</h3>${rows([['2026.01 – 12',t('제13대 로봇공학과 학생회장','13th President of the Robotics Engineering Student Council')],['2025.03 – 12',t('기획부 차장','Deputy Head of Planning')],['2022.03 – 12',t('기획부 부원','Planning Division Member')]])}</div>
  </div>
 </div></section>
 <section class="major" id="contact"><div class="wrap split"><h2>Contact</h2>
  <div class="contact"><a href="mailto:${email}">${email} ${icon('up')}</a><a href="${github}" target="_blank" rel="noopener">GitHub ${icon('up')}</a></div>
 </div></section>`;
}
function active(){
 const sections=$$('.major');
 let id=sections.length?sections.filter(el=>el.getBoundingClientRect().top<119).pop()?.id:'projects';
 if(sections.length&&scrollY+innerHeight>=document.documentElement.scrollHeight-3)id='contact';
 for(const a of $$('nav a')){if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
function render(move=true){
 let [area,id]=location.hash.slice(1).split('/');
 const item=area==='work'&&projects.find(p=>p.id===id);
 if(!item && area && !['profile','about','projects','skills','resume','awards','contact'].includes(area)){
  area='projects';history.replaceState(null,'','#projects');
 }
 chromeUI();
 if(item)article(item);else{document.title='SeongHyun Ji · 지성현 | Robotics Engineering';home()}
 if(move){const el=document.getElementById(area);if(el&&!item&&area!=='profile')el.scrollIntoView();else scrollTo(0,0)}
 active()
}
function menu(open){
 document.body.classList.toggle('expanded',open);
 const toggle=$('.mobile');
 toggle.setAttribute('aria-expanded',open);
 toggle.innerHTML=icon(open?'close':'menu');
}

document.addEventListener('toggle',({target})=>{
 if(!target.open && target.matches('details.more-photos'))target.querySelectorAll('video').forEach(video=>video.pause());
},true);
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),b=e.target.closest('[data-act],button'),d=$('dialog[open]');
 if(a||e.target===d||b?.dataset.act==='close')d?.close();
 if(a||b?.dataset.act==='dismiss'||b?.dataset.act==='search')menu(false);
 if(a?.hash&&a.hash===location.hash){e.preventDefault();render()}
 if(!b)return;
 const o=b.dataset;
 if(o.photo!=null)show(+o.photo);
 if(o.switch!=null){$('.compare .shot').outerHTML=shot(photos[+o.switch],+o.switch);$$('[data-switch]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}
 if(o.act==='lang'){
  const openStates=$$('details').map(el=>el.open);
  const list=$$('main section, .work'),a=list.filter(el=>el.getBoundingClientRect().top<=105).pop(),y=a?.getBoundingClientRect().top,i=list.indexOf(a);
  en=!en;save('pine-lang',en?'en':'ko');menu(false);render(false);
  $$('details').forEach((el,n)=>{el.open=openStates[n]});
  if(i>=0)scrollBy(0,$$('main section, .work')[i].getBoundingClientRect().top-y);
  active();
 }
 if(o.act==='mode'){dark=!dark;save('pine-mode',dark?'dark':'light');document.documentElement.dataset.mode=dark?'dark':'light';b.innerHTML=icon(dark?'sun':'moon')}
 if(o.act==='menu')menu(!document.body.classList.contains('expanded'));
 if(o.act==='search'){menu(false);find()}
 if(o.act==='next'||o.act==='prev')show(current+(o.act==='next'?1:-1));
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if($('#viewer').open){if(['ArrowLeft','ArrowRight'].includes(e.key))show(current+(e.key==='ArrowRight'?1:-1));return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if($('#finder').open)$('#finder').close();else find()}
});
window.addEventListener('scroll',active,{passive:true});
window.addEventListener('resize',()=>menu(false));
window.addEventListener('hashchange',()=>{$('dialog[open]')?.close();render();menu(false)});
render();menu(false);
