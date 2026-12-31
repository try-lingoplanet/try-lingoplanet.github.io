window.LPM_CONFIG={ownerEmail:'',firebase:{apiKey:''}};
(function(){const s=TRY.s;if(!s)return;const k='try-lpm-demo';let d={};try{d=JSON.parse(localStorage.getItem(k)||'{}')||{};}catch(e){}
 const o=(d.students||{})[s.uid]||{prog:{}};localStorage.setItem(k,JSON.stringify({students:{[s.uid]:Object.assign(o,{name:s.name,email:s.email,phone:s.phone,status:'approved',created:Date.now()})},pub:{phones:s.phones||[],clips:{},freeFilms:['zootopia']},staff:[],me:s.uid}));})();
