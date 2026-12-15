if(location.hash==='#ru' && document.documentElement.lang==='en')location.replace('/ru/')
const range=document.querySelector('.swipe input')
if(range)range.oninput=()=>range.parentElement.style.setProperty('--cut',range.value+'%')
const players=document.querySelectorAll('.player'),media=matchMedia('(prefers-reduced-motion: reduce)')
let playing=!media.matches && !navigator.connection?.saveData
const demos=[...document.querySelectorAll('img[data-demo]')].map(img=>({img,poster:img.getAttribute('src'),gif:'/'+img.dataset.demo+(['camera','audio'].includes(img.dataset.demo)?'.webp':'.gif'),visible:false}))
function renderMotion(){
 document.body.classList.toggle('paused',!playing)
 players.forEach(b=>{b.hidden=false;b.textContent=playing?b.dataset.stop:b.dataset.start})
 for(const {img,poster,gif,visible} of demos){
  const next=playing && visible && !document.hidden ? gif : (visible && !playing && img.dataset.still || poster)
  if(img.getAttribute('src')!==next)img.setAttribute('src',next)
 }
}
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
