(()=>{
const $=s=>document.querySelector(s), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* waving flag: hoist on the right */
const img=$('img.flag'), cv=document.createElement('canvas'), x=cv.getContext('2d');
cv.className=img.className; cv.style.cssText=img.style.cssText; cv.setAttribute('role','img'); cv.setAttribute('aria-label',img.alt);
const W=480,H=320,A=18; cv.width=W+20; cv.height=H+A*4;
const src=document.createElement('canvas'); src.width=W; src.height=H;
const pic=new Image();
pic.onload=()=>{src.getContext('2d').drawImage(pic,0,0,W,H);img.replaceWith(cv);
 (function wave(t){x.clearRect(0,0,cv.width,cv.height);
  for(let i=0;i<W;i+=2){const d=1-i/W, p=d*10-t/260, y=A*2+Math.sin(p)*A*d, s=Math.cos(p)*d;
   x.drawImage(src,i,0,2,H,i,y,3,H);
   x.fillStyle=s>0?`rgba(255,255,255,${s*.18})`:`rgba(0,0,0,${-s*.35})`;x.fillRect(i,y,2,H)}
  x.fillStyle='#D9B56D';x.fillRect(W,A*2-14,8,H+40);x.beginPath();x.arc(W+4,A*2-18,9,0,7);x.fill();
  if(!still)requestAnimationFrame(wave)})(0)};
pic.src=img.src;
/* tools: expanding panels */
document.querySelectorAll('.tool').forEach(t=>{t.onpointermove=t.onpointerleave=null;t.insertAdjacentHTML('beforeend','<em>افتح الداشبورد ←</em>')});
/* narrator for the story video (browser voice); times in seconds */
const LINES=[
[0,'أهلاً بيكم. ده داشبورد بيت جادجتس لتحليل الطلبات والمرتجعات.'],
[6,'نظرة عامة: صافي الإيراد ستة فاصلة اتنين وتلاتين مليون ريال.'],
[18,'في التوصيل: طلب من كل أربعة بيوصل متأخر.'],
[30,'بريدة والخبر والدمام والهفوف أعلى مدن في التأخير.'],
[42,'الطلب المتأخر بيترجع تقريباً ضعف الطلب اللي وصل في ميعاده.'],
[54,'وكل الطلبات المرفوضة على الباب، وعددها تمانين، كانت دفع عند الاستلام.'],
[66,'أكتر من نص العملاء رجعوا اشتروا تاني.'],
[74,'التوصيات: ظبط التوصيل، وأكد طلبات الكاش، وراجع جودة السماعات.'],
[84,'وصّل في الميعاد، وخلي العميل يرجع لك.']];
const v=$('#story'), cap=document.createElement('p'), lab=document.createElement('label'), tts=window.speechSynthesis;
cap.id='cap';cap.setAttribute('aria-live','polite');lab.id='narr';lab.innerHTML='<input type="checkbox" checked> صوت الراوي';
v.after(cap,lab);const on=lab.firstChild;let last=-1;
const hush=()=>{if(tts)tts.cancel();v.volume=1};
function say(t){if(!tts||!on.checked)return;hush();const voices=tts.getVoices(), u=new SpeechSynthesisUtterance(t);
 u.voice=voices.find(a=>a.lang==='ar-EG')||voices.find(a=>a.lang.startsWith('ar'))||null;
 if(voices.length&&!u.voice)return;u.lang=u.voice?u.voice.lang:'ar-EG';v.volume=.2;u.onend=()=>v.volume=1;tts.speak(u)}
v.addEventListener('timeupdate',()=>{let k=0;LINES.forEach((l,i)=>{if(v.currentTime>=l[0])k=i});if(k!==last&&!v.paused){last=k;cap.textContent=LINES[k][1];say(cap.textContent)}});
['pause','seeking','ended'].forEach(n=>v.addEventListener(n,()=>{last=-1;hush()}));
on.onchange=()=>{last=-1;if(!on.checked)hush()};
})();
/* background music: official YouTube embed; the local track stays as fallback */
(()=>{
const $=s=>document.querySelector(s), music=$('#music'), sound=$('#sound'), player=$('#player');
let yt, ready=false, box;
const wanted=()=>sound.getAttribute('aria-pressed')==='true';
const sync=()=>{if(!ready)return;wanted()&&!player.open?yt.playVideo():yt.pauseVideo()};
const fail=()=>{ready=false;music.muted=false;box.remove()};
$('#begin').addEventListener('click',()=>{
 if(location.protocol==='file:')return; /* YouTube refuses to play from a local file */
 box=document.createElement('div');box.id='ytbox';box.innerHTML='<div id="yt"></div>';document.body.append(box);
 window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('yt',{width:200,height:200,videoId:'2hE3ccF6z84',
  playerVars:{loop:1,playlist:'2hE3ccF6z84',playsinline:1},
  events:{onReady:()=>{ready=true;yt.setVolume(12);sync()},onStateChange:e=>{if(e.data===1)music.muted=true},onError:fail}})};
 const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=fail;document.head.append(s);
},{once:true});
sound.addEventListener('click',sync);
$('#watch').addEventListener('click',sync);
player.addEventListener('close',sync);
})();
