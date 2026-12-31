/* Trial copy: only the chosen year, first term, unit 1 */
const CLOUD={ok:true,user:null,doc:null,pub:null,staff:false,init(cb){const s=TRY.s;if(!s)return;CLOUD.user={uid:s.uid,email:s.email,displayName:s.name};CLOUD.doc={name:s.name,email:s.email,grade:+s.sk,term:1,status:'approved'};CLOUD.pub={whatsapp:(s.phones||[]).map(p=>p.phone)};cb();},
isOwner(){return false;},granted(g,t){return g===+TRY.s.sk&&(t||1)===1;},anyGranted(){return true;},async refresh(){},async logout(){location.href='../';},saveProg(){}};
