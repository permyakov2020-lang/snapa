if(location.hash==='#ru' && document.documentElement.lang==='en')location.replace('/ru/')
const range=document.querySelector('.swipe input')
if(range)range.oninput=()=>range.parentElement.style.setProperty('--cut',range.value+'%')
const players=document.querySelectorAll('.player'),media=matchMedia('(prefers-reduced-motion: reduce)')
let playing=!media.matches
const videos=[]
function renderMotion(){
 document.body.classList.toggle('paused',!playing)
 players.forEach(b=>{b.hidden=false;b.textContent=playing?b.dataset.stop:b.dataset.start})
 for(const {img,url,poster} of videos)img.src=playing?url:poster
}
players.forEach(b=>b.onclick=()=>{playing=!playing;renderMotion()})
media.onchange=()=>{playing=!media.matches;renderMotion()}
renderMotion()
const figures=[...document.querySelectorAll('[data-demo]')]
if(figures.length)fetch('/demos.json').then(r=>r.json()).then(files=>Promise.all(figures.map(async img=>{
 const url='data:image/gif;base64,'+files[img.dataset.demo].join('')
 const gif=new Image();gif.src=url;await gif.decode()
 videos.push({img,url,poster:img.src})
}))).then(renderMotion).catch(()=>{})

