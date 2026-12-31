/* Trial copy: no database here. The visitor comes from ../js/core.js */
window.LP_CONFIG={adminEmail:'',lockUnits:true,accentLive:true,firebase:null};
(function(){const s=TRY.s;if(!s)return;const id=s.uid,k='try_general_v1';let L={};try{L=JSON.parse(localStorage.getItem(k)||'{}')||{};}catch(e){}
 L.students=L.students||{};const o=L.students[id]||{prog:{},tests:{}};
 L.students={[id]:Object.assign(o,{uid:id,name:s.name,email:s.email,status:'approved',created:Date.now(),wantLevel:s.gl||'a1p',levels:Object.assign({accent1:{on:true}},s.gl?{[s.gl]:{on:true}}:{})})};
 L.me=id;L.cfg={phones:s.phones||[],admins:[]};L.scores=L.scores||{};try{localStorage.setItem(k,JSON.stringify(L));}catch(e){}})();
