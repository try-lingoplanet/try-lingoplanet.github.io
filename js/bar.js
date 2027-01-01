/* ===== The strip above every sample app: time left, opinion, subscribe ===== */
(function(){
const dir=location.pathname.split('/').filter(Boolean),here=dir.includes('movies')?'movies':dir.includes('skolish')?'skolish':'general';
const need={general:'gl',skolish:'sk'};
const prodNow=()=>here==='general'&&/^#accent/.test(location.hash)?'accent':here;
const S=TRY.s,E=TRY.esc;
if(!S||!TRY.live()||(need[prodNow()]&&!S[need[prodNow()]])){TRY.s=null;location.replace('../');return;}
document.documentElement.classList.add('try-on');
let box=null;
function sheet(html){close();box=document.createElement('div');box.className='trysheet';box.dir='rtl';box.innerHTML=`<div class="trybox" role="dialog" aria-modal="true"><button class="tryx" aria-label="اقفل">×</button>${html}</div>`;document.body.appendChild(box);
  box.addEventListener('click',e=>{e.stopPropagation();if(e.target===box||e.target.closest('.tryx'))close();});document.querySelectorAll('video,audio').forEach(v=>v.pause());}
function close(){if(box){box.remove();box=null;}}
addEventListener('keydown',e=>{if(e.key==='Escape')close();});
const waBtns=p=>S.phones.map(a=>`<a class="trywa" target="_blank" rel="noopener" href="${E(TRY.wa(a.phone,TRY.msg(p)))}">كلّم ${E(a.name||'الأدمن')} على واتساب<small dir="ltr">${E(a.phone)}</small></a>`).join('');
const off=()=>S.discount?`<p class="tryoff">خصم <b>${S.discount}%</b> لأصحاب التجربة</p>`:'';
TRY.want=function(p){p=p||prodNow();TRY.up({['want.'+p]:Date.now()}).catch(()=>{});
  sheet(`<h2>عجبك ${E(TRY.PROD[p].t)}؟</h2><p>الجزء ده للمشتركين. كلّم الأدمن دلوقتي ويفتحلك الباقي كله.</p>${off()}${waBtns(p)}`);};
TRY.lockedSpeak=k=>{sheet(`<h2>${k==='talk'?"Let's Talk · 30 يوم سبيكنج":'اختبار السبيكنج'}</h2><p>${k==='talk'?'كل يوم بتجاوب بصوتك على 5 أسئلة، وبيوصلك تقرير بأخطائك.':'بتسجّل إجاباتك، وتاخد تقرير بأخطائك في النطق والجرامر ودرجة من 10.'} التسجيل والتصحيح متاحين للمشتركين فقط.</p>${off()}${waBtns('general')}`);TRY.up({'want.general':Date.now()}).catch(()=>{});};
TRY.rate=function(p){p=p||prodNow();const m=TRY.myFb(p)||{};let st=m.stars||0;
  sheet(`<h2>إيه رأيك في ${E(TRY.PROD[p].t)}؟</h2><div class="trystars" role="group" aria-label="التقييم">${[1,2,3,4,5].map(i=>`<button data-st="${i}" aria-label="${i} من 5">★</button>`).join('')}</div>
   <label class="trylab" for="tryTx">إيه اللي عجبك؟ وإيه اللي ناقص؟</label><textarea id="tryTx" rows="4" maxlength="1000">${E(m.text||'')}</textarea><p class="tryerr" id="tryEr" role="alert"></p><button class="trygo" id="trySend">ابعت رأيك</button>`);
  const draw=()=>box.querySelectorAll('[data-st]').forEach(b=>b.classList.toggle('on',+b.dataset.st<=st));draw();
  box.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{st=+b.dataset.st;draw();});
  box.querySelector('#trySend').onclick=async e=>{const er=box.querySelector('#tryEr');if(!st){er.textContent='اختار عدد النجوم الأول.';return;}
    const b=e.currentTarget;b.disabled=true;b.textContent='بيتبعت…';
    try{await TRY.feedback(p,st,box.querySelector('#tryTx').value.trim());sheet(`<h2>وصلنا رأيك، شكرًا ليك!</h2><p>حابب تكمّل معانا؟ كلّم الأدمن دلوقتي.</p>${off()}${waBtns(p)}`);card();}
    catch(x){console.warn(x);b.disabled=false;b.textContent='ابعت رأيك';er.textContent='الرأي ما اتبعتش. اتأكد من النت وجرّب تاني.';}};};
/* strip */
const n=TRY.left(),bar=document.createElement('div');bar.className='trybar';bar.dir='rtl';
bar.innerHTML=`<a href="../" class="tryhome" aria-label="كل المنتجات">كل المنتجات</a><span class="tryleft">${n===1?'آخر يوم':n===2?'باقي يومين':'باقي '+n+' أيام'}</span><span class="trysp"></span><button class="tryrate">رأيك</button><button class="trysub">عايز أشترك</button>`;
bar.querySelector('.tryrate').onclick=()=>TRY.rate();bar.querySelector('.trysub').onclick=()=>TRY.want();
/* opinion card at the end of every page */
function card(){const m=document.querySelector('#app main')||document.querySelector('#app .mv');if(!m)return;let c=m.querySelector(':scope > .trycard');const p=prodNow(),done=!!TRY.myFb(p),key=p+done;
  if(c&&c.dataset.k===key&&!c.nextElementSibling)return;if(!c){c=document.createElement('section');c.className='trycard';c.dir='rtl';}
  c.dataset.k=key;c.innerHTML=`<div><h3>${done?'شكرًا على رأيك!':'اكتب رأيك وابعته لنا'}</h3><p>${S.discount?`عجبك؟ كلّم الأدمن دلوقتي واحصل على خصم ${S.discount}%.`:'عجبك؟ كلّم الأدمن دلوقتي واشترك.'}</p></div><div class="trycb"><button class="tryrate">${done?'عدّل رأيك':'اكتب رأيك'}</button><button class="trysub">عايز أشترك</button></div>`;
  c.querySelector('.tryrate').onclick=()=>TRY.rate();c.querySelector('.trysub').onclick=()=>TRY.want();m.appendChild(c);}
/* what they opened: collected here, written at most once a minute */
const seen=new Set(),sent=new Set();let last='',t=null,first=true;
function look(){const p=prodNow(),h=location.hash.slice(1);let k='';
  if(p==='accent'){const m=/^accent\/(l\d-\d+)/.exec(h);k=m?'accent_'+m[1]:'';}
  else if(p==='movies'){const m=/^film\/[\w-]+\/(\d+)/.exec(h);k=m?'movies_scene'+m[1]:'';}
  else if(/\/talk$|^talk$/.test(h))k='general_letstalk';
  else{const m=/unit-\d\/(\w+)/.exec(h);k=m?p+'_'+m[1]:/unit-\d/.test(h)?p+'_unit':'';}
  if(k&&!sent.has(k))seen.add(k);if(p!==last){last=p;first=true;}
  if(first){first=false;flush();}else if(seen.size&&!t)t=setTimeout(flush,60000);}
function flush(){clearTimeout(t);t=null;const a=[...seen];seen.clear();a.forEach(k=>sent.add(k));if(TRY.live())TRY.track(prodNow(),a);}
addEventListener('hashchange',look);document.addEventListener('visibilitychange',()=>{if(document.hidden&&seen.size)flush();});
document.addEventListener('DOMContentLoaded',()=>{document.body.prepend(bar);look();const a=document.getElementById('app');let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;card();});}).observe(a,{childList:true,subtree:true});card();
  setInterval(()=>{if(!TRY.live())location.replace('../');},30000);
  /* check with the server that this trial is still the same one */
  if(TRY.ON)TRY.fb().then(()=>TRY.refresh()).then(s=>{if(!s||!TRY.live(s))location.replace('../');}).catch(e=>console.warn(e));});
})();
