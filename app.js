'use strict'
const P = window.PORTFOLIO
const $ = s => document.querySelector(s)
const main = $('#main'), dialog=$('#viewer')
const project = id => P.projects.find(p=>p.id===id)
const svg = {
 linked:'<path d="M5.1 7.5A2.2 2.2 0 1 1 5.1 3a2.2 2.2 0 0 1 0 4.5ZM3.2 9h3.9v12H3.2zM9.5 9h3.7v1.7h.1c.5-.9 1.7-2 3.7-2 4.1 0 4.7 2.7 4.7 6.1V21h-3.9v-5.6c0-1.4 0-3.3-2.1-3.3-2 0-2.3 1.5-2.3 3.2V21H9.5Z" fill="currentColor" stroke="none"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16H3V3h13v1"/>',
 document:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 3 21 12 6 21Z"/>',
 zoom:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
 list:'<path d="M4 5h16M4 12h16M4 19h16"/>'
}
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24">${svg[name]}</svg>`
const esc = s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')
const img=(src,alt,eager=false)=>`<img src="assets/${src}.webp" alt="${esc(alt)}" decoding="async" ${eager?'':'loading="lazy"'}>`
const outside='target="_blank" rel="noopener noreferrer"'
const photo=(file,caption,eager=false,showCaption=true)=>`<figure class="photo f-${file}"><button type="button" class="enlarge" data-photo="${file}" ${showCaption?'':'data-no-caption'} aria-label="Enlarge photo. ${esc(caption)}">${img(file,caption,eager)}<span>${icon('zoom')}</span></button>${showCaption?`<figcaption>${caption}</figcaption>`:''}</figure>`
const gridButton=()=>`<a class="text-link" href="#projects">${icon('grid')}All projects</a>`
const diagram=`<a class="drawing" href="#work/lift" aria-label="Explore the high-force mechanical lift">
  <img src="assets/lift.svg" alt="Technical illustration based on the lift assembly">
  <svg viewBox="0 -44 662 496" aria-hidden="true" class="labels">
    <path d="M426 49l42-40h126M349 84l-42-41H190M289 282l143 85h128"/>
    <g><circle cx="426" cy="49" r="4"/><circle cx="349" cy="84" r="4"/><circle cx="289" cy="282" r="4"/></g>
    <text x="594" y="-2" text-anchor="end">Lead screw</text>
    <text x="190" y="32">Lift plate</text>
    <text x="560" y="356" text-anchor="end">Input shaft</text>
  </svg></a>`
function card(id,i) {
 const p=project(id)
 return `<a class="project p-${id}" href="#work/${id}"><div class="cover">${id==='lure'?Casting.chart(42.57,true,true).svg:img(p.cover,p.alt,i<3)}
 ${p.video?`<span class="play" aria-label="Includes video">${icon('play')}</span>`:''}</div>
 <div class="project-title"><p class="eyebrow">${p.category}</p><h3>${p.title}</h3><p>${p.summary}</p></div></a>`
}
function additional(id) {
 const p=project(id)
 return `<a class="other" href="#work/${id}">${img(p.cover,'')}<div><h4>${p.title}</h4><span>${p.summary}</span></div></a>`
}
function job([org,position,year,town,description,link]) {
 return `<article class="job"><div class="job-meta"><span>${year}</span><span>${town}</span></div><div><h3>${org}</h3><p class="position">${position}</p>
 ${description?'<p>'+description+'</p>':''}
 ${link==='dow'?'<a class="text-link" href="#work/dow">See the reliability tools</a>':link==='nmip'?'<div class="experience-photos">'+P.nanoPhotos.map(([file,caption])=>photo(file,caption,false,false)).join('')+'</div>':''}</div></article>`
}
function story(i){
 const a=P.about[i]
 return `<div class="personal-photo"><button class="enlarge" type="button" data-photo="${a.photo}" aria-label="Enlarge. ${a.alt}">${img(a.photo,a.alt)}<span>${icon('zoom')}</span></button></div>
 <div class="personal-copy"><h3>${a.title}</h3><p>${a.body}</p>${a.technical?`<p>${a.technical}</p>`:''}${a.link?`<a class="text-link" ${outside} href="${a.link[0]}">${icon('play')}${a.link[1]}</a>`:''}
 </div>
 ${a.photos?`<div class="personal-gallery">${a.photos.map(([src,cap])=>photo(src,cap)).join('')}</div>`:''}`
}
function home(){
 return `<section class="hero" id="home">
  <div class="wrap intro">
   <div class="words">
     <p class="eyebrow kicker">Tufts University · Class of 2028</p>
     <h1>Max <em>Zhang</em></h1>
     <p class="bio">${P.intro}</p>
     <div class="actions"><a class="pill prime" href="#projects">View projects</a><a class="social" href="${P.linkedin}" ${outside}>${icon('linked')}LinkedIn</a></div>
   </div>
   ${diagram}
  </div>
 </section>
 <section class="work wrap" id="projects">
   <div class="section-head"><h2>Selected projects</h2>
    <div class="switch" role="group" aria-label="Project display">
     <button type="button" aria-pressed="true" data-layout="grid" aria-label="Grid view" title="Grid view">${icon('grid')}</button>
     <button type="button" aria-pressed="false" data-layout="list" aria-label="List view" title="List view">${icon('list')}</button>
    </div>
   </div>
   <div id="project-grid">${P.featured.map(card).join('')}
    <div class="more"><h3>More projects</h3>${P.more.map(additional).join('')}</div></div>
 </section>
 <section class="experience" id="experience"><div class="wrap split">
    <div><h2>Experience</h2><a class="text-link" ${outside} href="${P.resume}">${icon('document')}View résumé</a></div>
    <div>${P.experience.map(job).join('')}</div>
 </div></section>
 <section class="wrap about" id="about">
  <div class="about-intro">
   <div class="portrait">${img('max','Portrait of Max Zhang')}</div>
   <div><h2>About me</h2>
   <p class="lead">I’ve been building robots since high school. At Tufts, I’m studying mechanical engineering and exploring AI development, manufacturing, and hands-on mechanical design.</p>
   <dl class="tools">
   <div><dt>Education</dt><dd>Tufts University, B.S. in Mechanical Engineering expected May 2028</dd></div>
   <div><dt>Design & fabrication</dt><dd>SolidWorks, mill and lathe, 3D printing, laser cutting</dd></div>
   <div><dt>Code & electronics</dt><dd>MATLAB, Python, C++, KiCad</dd></div>
   <div><dt>Industry tools</dt><dd>SAP, Excel, Microsoft Copilot</dd></div>
   <div><dt>Honors</dt><dd>Eagle Scout, Congressional Award Gold Medal</dd></div>
   </dl></div>
  </div>
  <div class="personal">
   <div class="topics" role="group" aria-label="Outside the classroom">${P.about.map((s,i)=>`<button type="button" data-topic="${i}" aria-pressed="${i===0}" aria-controls="story">${s.label}</button>`).join('')}</div>
   <div class="story" id="story">${story(0)}</div>
  </div>
 </section>`
}
function dowCase(p,pics){
 return `<div class="dow-gallery">${pics.join('')}</div>
  <div class="writing dow-projects">${p.dowProjects.map(d=>`<section class="dow-project">
   <h2>${d.title}</h2>
   <p>${d.intro}</p>
   ${d.detail?`<p>${d.detail}</p>`:''}
  </section>`).join('')}</div>`
}
function detail(p) {
 const ids=P.featured.concat(P.more), next=project(ids[(ids.indexOf(p.id)+1)%ids.length])
 const video=p.video?`<figure class="demo"><video controls muted playsinline preload="metadata" aria-label="${esc(p.video[1])}" src="assets/${p.video[0]}" poster="assets/${p.video[2]}"></video><figcaption>${p.video[1]}</figcaption></figure>`:''
 const article=(rows)=>rows.map(([title,text])=>`<section><h3>${title}</h3><p>${text}</p></section>`).join('')
 const pics=p.gallery.map(([file,caption],i)=>photo(file,caption,i<2))
 return `<article class="case c-${p.id}"><div class="case-head"><div class="narrow">
  ${gridButton()}
  <p class="eyebrow kicker">${p.category}</p><h1>${p.title}</h1><p class="tagline">${p.opening}</p>
  <div class="context"><span>${p.context}</span><span>${p.team}</span><span>${p.date}</span></div>
 </div></div>
 <div class="narrow">
  <section class="role"><h2>My role</h2><p>${p.role}</p></section>
  ${p.facts?`<dl class="facts">${p.facts.map(([num,caption])=>`<div><dt>${caption}</dt><dd>${num}</dd></div>`).join('')}</dl>`:''}
  ${p.id==='dow'?dowCase(p,pics):`
  ${p.id==='lure'?Casting.markup():p.video?`<div class="pair">${pics.shift()}${video}</div>`:`<div class="pair">${pics.splice(0,2).join('')}</div>`}
  <div class="writing main-story">${article(p.story)}</div>
  ${pics.length?`<div class="morepics count-${pics.length}">${pics.join('')}</div>`:''}
  `}
  ${p.document?`<a class="pill document" href="${p.document[0]}" ${outside}>${icon('document')}${p.document[1]} <span>PDF</span></a>`:''}
  <div class="next">${gridButton()}<a href="#work/${next.id}"><span class="eyebrow">Next project</span><strong>${next.title}</strong></a></div>
 </div></article>`
}
$('#contact').innerHTML=`<div class="wrap"><div class="contact-main">
 <div><h2>Get in <em>touch</em></h2><div class="email"><a href="mailto:${P.email}">${P.email}</a><button id="copy" aria-label="Copy email address" title="Copy email address">${icon('copy')}</button><span role="status"></span></div></div>
 <div class="actions"><a class="pill prime" href="mailto:${P.email}">${icon('mail')}Email me</a><a class="social" href="${P.linkedin}" ${outside}>${icon('linked')}LinkedIn</a></div>
</div><div class="foot"><span>© ${new Date().getFullYear()} Max Zhang</span><a href="#home">Back to top</a></div></div>`
$('.resume').href=P.resume
let copyTimer
$('#copy').onclick=async()=>{
 let success=false
 try {await navigator.clipboard.writeText(P.email);success=true}
 catch(e){
  const range=document.createRange(),selection=getSelection()
  range.selectNodeContents($('.email a'))
  selection.removeAllRanges();selection.addRange(range)
  try{success=document.execCommand('copy')}catch{}
  if(success)selection.removeAllRanges()
 }
 $('.email [role=status]').textContent=success?'Copied':'Email selected for copying'
 clearTimeout(copyTimer)
 copyTimer=setTimeout(()=>$('.email [role=status]').textContent='',2500)
}
function menu(open){
  $('#navigation').classList.toggle('open',open)
  $('.menu').setAttribute('aria-expanded',open)
  $('.menu').setAttribute('aria-label',open?'Close navigation':'Open navigation')
}
$('.menu').onclick=()=>menu(!$('#navigation').classList.contains('open'))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#navigation').classList.contains('open')){menu(false);$('.menu').focus()}
})
let layout='grid', current='', lastProject=null
function setLayout(mode){
  layout=mode
  document.querySelectorAll('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.layout===mode))
  $('#project-grid').classList.toggle('as-list',mode==='list')
}
document.addEventListener('click',e=>{
  if(!e.target.closest('.menu'))menu(false)
  const b=e.target.closest('button')
  if(b?.dataset.layout)setLayout(b.dataset.layout)
  if(b?.dataset.topic){
   document.querySelectorAll('[data-topic]').forEach(el=>el.setAttribute('aria-pressed',el===b))
   $('#story').innerHTML=story(+b.dataset.topic)
  }
  if(b?.dataset.photo){
   const caption=b.dataset.caption||b.querySelector('img').alt
   $('#viewer img').src='assets/'+b.dataset.photo+'.webp'
   $('#viewer img').alt=caption
   $('#viewer figcaption').textContent=b.hasAttribute('data-no-caption')?'':caption
   $('#viewer figcaption').hidden=b.hasAttribute('data-no-caption')
   dialog.showModal()
  }
  const a=e.target.closest('a')
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  const dest=a.getAttribute('href')
  if(dest==='#main'){e.preventDefault();main.focus();return}
  if(!dest?.startsWith('#'))return
  if(!current && dest.startsWith('#work/'))lastProject=dest
  if(dest===location.hash){e.preventDefault();route()}
})
dialog.onclick=e=>{if(e.target===dialog||e.target.closest('.close'))dialog.close()}
function route(){
 if(dialog.open)dialog.close()
 const hash=location.hash.slice(1)||'home'
 const p=hash.startsWith('work/')&&project(hash.slice(5).split('?')[0])
 const from=current
 current=p?p.id:''
 if(from!==current||!main.dataset.ready){
  main.innerHTML=p?detail(p):home()
  main.dataset.ready='1'
  if(!p)setLayout(layout)
  Casting.mount()
 }
 document.title=p?p.title+' | Max Zhang':'Max Zhang — Mechanical Engineering Portfolio'
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash===(p?'#projects':'#'+hash))a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
 const target=document.getElementById(hash)
 if(p||hash==='home'||!target){
  if(from||p)main.focus({preventScroll:true})
  window.scrollTo({top:0,behavior:'instant'})
 } else {
  const restore=from&&hash==='projects'&&lastProject&&[...document.querySelectorAll('#project-grid a')].find(a=>a.hash===lastProject)
  if(restore){
    restore.focus({preventScroll:true})
    if(restore.getBoundingClientRect().top-target.getBoundingClientRect().top>260){restore.scrollIntoView({block:'center',behavior:'instant'});return}
  }else{
    target.setAttribute('tabindex','-1')
    target.focus({preventScroll:true})
  }
  target.scrollIntoView({block:'start',behavior:'instant'})
 }
}
history.scrollRestoration='manual'
window.addEventListener('hashchange',route)
route()
