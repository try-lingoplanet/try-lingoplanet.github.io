/* ===== جرّب لينجو بلانت · session and data, shared by the main page, the sample apps and the dashboard ===== */
(function(){
const C=window.TRY_CONFIG,DAY=864e5,SK='try_session',DK='try_local_db';
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}};
const PROD={general:{t:'الإنجليزي العام',en:'General English'},accent:{t:'الأمريكان أكسنت',en:'American Accent'},movies:{t:'إنجليزي الأفلام',en:'Lingo Planet Movies'},skolish:{t:'سكولش · إنجليزي المدارس',en:'Skolish'},german:{t:'الألماني',en:'Lingo Planet Deutsch'}};
const LVL={preA1:'Pre A1',a1p:'A1+',a2:'A2',a2p:'A2+',b1:'B1',b1p:'B1+',b2:'B2',b2p:'B2+',c1:'C1'};
const YR={9:'تالتة إعدادي',1:'أولى ثانوي',2:'تانية ثانوي عام',4:'تانية بكالوريا',3:'تالتة ثانوي عام'};
const ON=!!C.firebase;
let app=null,auth=null,db=null,ready=null;
const load=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('load '+u));document.head.appendChild(s);});
function fb(){ /* loads Firebase once */
  if(!ON)return Promise.resolve();
  return ready=ready||(async()=>{const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';await load(V+'app-compat.js');await Promise.all([load(V+'auth-compat.js'),load(V+'firestore-compat.js')]);
    app=firebase.apps.length?firebase.app():firebase.initializeApp(C.firebase);auth=firebase.auth();db=firebase.firestore();
    await new Promise(r=>{const off=auth.onAuthStateChanged(()=>{off();r();});});})().catch(e=>{ready=null;throw e;});
}
const L=()=>Object.assign({users:{},phones:{},fb:{},crm:{},pub:null,staff:[],visits:{},me:null},ls(DK)||{});
const ms=t=>!t?0:t.toMillis?t.toMillis():+t;
const T={
  C,PROD,LVL,YR,ON,DAY,ls,ms,get db(){return db;},get auth(){return auth;},fb,L,saveL:d=>ls(DK,d),
  s:ls(SK),
  esc:s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  exp:s=>s.created+C.days*DAY,
  left(s){s=s||T.s;return s?Math.min(C.days,Math.max(0,Math.ceil((T.exp(s)-Date.now())/DAY))):0;},
  live(s){s=s||T.s;return !!s&&T.exp(s)>Date.now();},
  phone(p){p=String(p||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[^\d+]/g,'').replace(/^00/,'+');
    if(/^01[0125]\d{8}$/.test(p))return '2'+p;if(/^1[0125]\d{8}$/.test(p))return '20'+p;p=p.replace(/^\+/,'');
    if(/^20/.test(p))return /^201[0125]\d{8}$/.test(p)?p:'';return /^[1-9]\d{9,14}$/.test(p)?p:'';},
  wa:(p,m)=>'https://wa.me/'+(T.phone(p)||String(p).replace(/\D/g,''))+'?text='+encodeURIComponent(m||''),
  who(){return ON?(auth&&auth.currentUser?{uid:auth.currentUser.uid,email:auth.currentUser.email||'',anon:auth.currentUser.isAnonymous,name:auth.currentUser.displayName||''}:null):(L().me||null);},
  async login(email){ /* dashboard admins only; visitors register with a name and a number */
    if(!ON){const d=L();d.me={uid:'u_'+email.replace(/\W/g,'_'),email,name:''};T.saveL(d);return;}
    await fb();const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await auth.signInWithPopup(p);
  },
  async logout(){ls(SK,null);T.s=null;if(ON){await fb();await auth.signOut();}else{const d=L();d.me=null;T.saveL(d);}},
  async pub(){let p=null;if(ON){try{await fb();const x=await db.doc('config/public').get();p=x.exists?x.data():null;}catch(e){console.warn(e);}}else p=L().pub;
    p=Object.assign({phones:[],discount:0,note:''},p||{});if(!p.phones.length)p.phones=C.phones;return p;},
  /* read the visitor's trial again and keep a copy for the sample apps */
  async refresh(){const w=T.who();if(!w){ls(SK,null);T.s=null;return null;}
    let d=null;if(ON){const x=await db.doc('trials/'+w.uid).get();d=x.exists?x.data({serverTimestamps:'estimate'}):null;}else d=L().users[w.uid]||null;
    if(!d){ls(SK,null);T.s=null;return null;}
    const p=await T.pub();T.s=Object.assign({},d,{uid:w.uid,created:ms(d.created),phones:p.phones,discount:+p.discount||0});delete T.s.seen;ls(SK,T.s);return T.s;},
  /* register with a name and a number. The same number from another browser continues the same week */
  async start(name,phone){
    if(ON){await fb();if(!auth.currentUser)await auth.signInAnonymously();const w=T.who(),pr=db.doc('phones/'+phone),tr=db.doc('trials/'+w.uid),row={name,phone,email:w.email};
      const old=await pr.get({source:'server'});
      if(old.exists){const c=old.data().created;if(!c)throw new Error('used');await tr.set({...row,created:c});}
      else{const ts=firebase.firestore.FieldValue.serverTimestamp(),b=db.batch();b.set(pr,{uid:w.uid,created:ts});b.set(tr,{...row,created:ts});await b.commit();}}
    else{const d=L();d.me=d.me||{uid:'u_'+Date.now(),email:'',name:''};const o=d.phones[phone]=d.phones[phone]||{uid:d.me.uid,created:Date.now()};d.users[d.me.uid]={name,phone,email:d.me.email,created:o.created};T.saveL(d);}
    return T.refresh();},
  async up(o){ /* o = {'open.general':time} style paths */
    if(!T.s)return;if(ON){await fb();if(!auth.currentUser)return;await db.doc('trials/'+T.s.uid).update(o);}
    else{const d=L(),u=d.users[T.s.uid];if(!u)return;for(const k in o){const p=k.split('.');let x=u;while(p.length>1){const q=p.shift();x=x[q]=x[q]||{};}x[p[0]]=o[k];}T.saveL(d);}},
  async pick(k,v){await T.up({[k]:v});T.s[k]=v;ls(SK,T.s);},
  track(prod,what){const n=Date.now(),o={['open.'+prod]:n,last:n};(what||[]).forEach(k=>o['seen.'+k]=n);return T.up(o).catch(e=>console.warn('track',e));},
  async feedback(prod,stars,text){const s=T.s,row={uid:s.uid,name:s.name,phone:s.phone,product:prod,stars,text:text.slice(0,1000)};
    if(ON){await fb();row.at=firebase.firestore.FieldValue.serverTimestamp();await db.doc('feedback/'+s.uid+'_'+prod).set(row);}else{const d=L();row.at=Date.now();d.fb[s.uid+'_'+prod]=row;T.saveL(d);}
    const k='try_fb_'+s.uid,m=ls(k)||{};m[prod]={stars,text};ls(k,m);},
  myFb:p=>((ls('try_fb_'+(T.s||{}).uid)||{})[p]),
  async visit(){const k=T.day(Date.now());if(ls('try_visit')===k)return;ls('try_visit',k);
    try{if(ON){await fb();const r=db.doc('visits/'+k);await db.runTransaction(async t=>{const x=await t.get(r);x.exists?t.update(r,{n:x.data().n+1}):t.set(r,{n:1});});}else{const d=L();d.visits[k]=(d.visits[k]||0)+1;T.saveL(d);}}catch(e){console.warn('visit',e);}},
  day(t){const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');},
  msg(prod){const s=T.s||{},x=prod==='general'&&s.gl?' (ليفل '+LVL[s.gl]+')':prod==='skolish'&&s.sk?' ('+YR[s.sk]+')':'';
    return `السلام عليكم 👋\nأنا جرّبت لينجو بلانت مجانًا وعايز أشترك في: ${prod?PROD[prod].t+x:'…'}\nالاسم: ${s.name||''}\nالرقم: ${s.phone?'+'+s.phone:''}`+(s.discount?`\nوعايز خصم التجربة ${s.discount}%`:'');}
};
window.TRY=T;
})();
