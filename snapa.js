if(location.hash==='#ru' && document.documentElement.lang==='en')location.replace('/ru/')
const range=document.querySelector('.swipe input')
if(range)range.oninput=()=>range.parentElement.style.setProperty('--cut',range.value+'%')
const players=document.querySelectorAll('.player'),media=matchMedia('(prefers-reduced-motion: reduce)')
let playing=!media.matches && !navigator.connection?.saveData
const narrow=matchMedia('(max-width: 700px)')
const motionFor=url=>url.replace(/\.webp$/, '-motion.webp')
const demos=[...document.querySelectorAll('img[data-demo]')].map(img=>{
 const source=img.closest('picture')?.querySelector('source')
 return {img,source,poster:img.getAttribute('src'),near:source?.getAttribute('srcset'),visible:false}
})
function renderMotion(){
 document.body.classList.toggle('paused',!playing)
 players.forEach(b=>{b.hidden=false;b.textContent=playing?b.dataset.stop:b.dataset.start})
 for(const {img,poster,near,source,visible} of demos){
  const small=source && narrow.matches
  const active=playing && visible && !img.closest('[hidden]') && !document.hidden
  const next=active && !small ? motionFor(poster) : poster
  if(img.getAttribute('src')!==next)img.setAttribute('src',next)
  if(source){
   const variant=active && small ? motionFor(near) : near
   if(source.getAttribute('srcset')!==variant)source.setAttribute('srcset',variant)
   const link=img.closest('a')
   if(link)link.href=motionFor(small ? near : poster)
  }
 }
}
narrow.addEventListener('change',renderMotion)
players.forEach(b=>b.onclick=()=>{playing=!playing;renderMotion()})
media.onchange=()=>{playing=!media.matches;renderMotion()}
document.addEventListener('visibilitychange',renderMotion)
if('IntersectionObserver' in window){
 const watch=new IntersectionObserver(entries=>{
  for(const entry of entries)demos.find(d=>d.img===entry.target).visible=entry.isIntersecting
  renderMotion()
 },{threshold:0.08})
 demos.forEach(d=>watch.observe(d.img))
}else demos.forEach(d=>d.visible=true)
renderMotion()

for(const section of document.querySelectorAll('.reel')){
 const options=section.querySelector('.reel-switch')
 const buttons=[...options.querySelectorAll('button')]
 const panels=[...section.querySelectorAll('.reel-pane')]
 function showClip(index){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  panels.forEach((panel,i)=>{
   panel.hidden=i!==index
   const demo=demos.find(d=>panel.contains(d.img))
   if(demo) demo.visible=!panel.hidden && (!('IntersectionObserver' in window) || (panel.getBoundingClientRect().top<innerHeight && panel.getBoundingClientRect().bottom>0))
  })
  renderMotion()
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>showClip(i)))
 options.hidden=false
 showClip(0)
}
