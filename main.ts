import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const VL='\0#VALUE!',NU='\0#NUM!',NE='\0#N/A',RF='\0#REF!',DV='\0#DIV/0!',NM='\0#NAME?',CI='\0#CIRC!';
const e=v=>typeof v==='string'&&v[0]==='\0';
const EP=-25569;
const RX=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|([<>=]+|[-+*/^&%(),]))/g;
let RR;
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const ps=src=>{
RR=[];
const ts=[...src.matchAll(RX)];
let i=0;
const op=v=>ts[i]?.[5]===v;
const ch=(nx,os)=>()=>{let a=nx();while(ts[i]?.[5]&&os.includes(ts[i][5])){const o=ts[i++][5];a=[o,a,nx()];}return a;};
const at=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const pr=()=>{
const t=ts[i++];
if(!t)throw 0;
if(t[1]!==undefined)return['l',+t[1]];
if(t[2]!==undefined)return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]!==undefined){const[p,q]=t[3].replaceAll('$','').split(':');const a=at(p);const b=q?at(q):a;const g=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];RR.push(g);return g;}
if(t[4]!==undefined){
const w=t[4].toUpperCase();
if(op('(')){i++;const a=[];while(!op(')')){a.push(cm());if(op(','))i++;}i++;const r=AR[w];if(r&&(a.length<(r/10|0)||a.length>r%10))return['e',VL];return['f',w,a];}
return{TRUE:['l',true],FALSE:['l',false]}[w]||['x',w];
}
if(t[5]==='('){const a=cm();if(!op(')'))throw 0;i++;return a;}
throw 0;
};
const un=()=>{let a=op('-')||op('+')?['u',ts[i++][5],un()]:pr();while(op('%')){i++;a=['p',a];}return a;};
const cm=ch(ch(ch(ch(ch(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const t=cm();
if(i-ts.length)throw 0;
return t;
};
const wb=text=>{
const cs={},fs=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const[rn,s]=ln.split('\t'),x={c:rn.charCodeAt(0)&31,r:+rn.slice(1),ref:rn};
if(s[0]==='='){x.a=ps(s.slice(1));x.rr=RR;fs.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cs[x.r*32+x.c]=x;
}
for(const f of fs)f.d=fs.filter(y=>f.rr.some(q=>y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4]));
for(const f of fs){
const seen=new Set([f]),st=[...f.d];
while(st.length){const w=st.pop();if(w===f){f.cc=1;break;}if(!seen.has(w))seen.add(w),st.push(...w.d);}
}
const tr=n=>{try{return ev(n);}catch(e){return e;}};
const fn=x=>isFinite(x)?x:NU;
const V=(c,r)=>{const x=cs[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.cc)return CI;x.v??=tr(x.a)??0;return x.v;};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!=='string')return v===null?0:+v;if(e(v))throw v;const m=NR.exec(v);if(!m)throw VL;return m[2]?+m[1]/100:+m[1];};
const S=v=>{if(e(v))throw v;return typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15)||0);};
const B=v=>{if(typeof v!=='string')return v===null?false:!!v;if(e(v))throw v;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw VL;};
const rk=v=>'nsb'.indexOf((typeof v)[0]);
const zb=(v,o)=>v??(typeof o==='number'?0:typeof o==='string'?'':false);
const cv=(a,b)=>{a=zb(a,b);b=zb(b,a);const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;};
const rc=n=>n[0]==='g'?n:null;
const ci=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?ci(q):[N(ev(x))]){if(e(v))throw v;if(typeof v==='number')o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!==rk(v))continue;const o=cv(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const NA=(a,i)=>Math.trunc(N(ev(a[i])));
const sd=(a,L)=>{const t=S(ev(a[0]));const n=a.length===2?NA(a,1):1;if(n<0)return VL;return L?t.slice(0,n):t.slice(t.length-n);};
const pt=(a,k)=>{const n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)return NU;const d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const ex=(a,h)=>{const x=ns(a);return x.length?x.reduce((m,y)=>h?Math.max(m,y):Math.min(m,y)):0;};
const F={
SUM:a=>fn(ns(a).reduce((s,y)=>s+y,0)),
AVERAGE:a=>{const x=ns(a);return x.length?fn(x.reduce((s,y)=>s+y,0)/x.length):DV;},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of ci(q))if(typeof v==='number')n++;continue;}const v=tr(x);if(typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&NR.test(v))n++;}return n;},
IF:a=>B(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false,
VLOOKUP:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return NE;const q=rc(a[1]);if(!q)return VL;const c=NA(a,2);const p=a.length===4?B(ev(a[3])):true;if(c<1)return VL;if(c>q[3]-q[1]+1)return RF;const k=lk(v,ci(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?NE:V(q[1]+c-1,q[2]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return VL;let r=NA(a,1);let c=1;if(a.length===3)c=NA(a,2);else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return VL;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return V(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return NE;const q=rc(a[1]);if(!q)return VL;const t=a.length===3?Math.sign(NA(a,2)):1;if(q[2]!==q[4]&&q[1]!==q[3])return NE;const k=lk(v,ci(q),t);return k<0?NE:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?ci(q):[ev(x)])s+=S(v);}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>S(ev(a[0])).length,
DATE:a=>{const p=[NA(a,0),NA(a,1),NA(a,2)];if(p[0]<1900||p[0]>9999)return NU;const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+p[2]-1-EP;return s>=61&&s<=2958465?s:NU;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
const ev=n=>{
switch(n[0]){
case'l':return n[1];
case'g':return n[1]===n[3]&&n[2]===n[4]?V(n[1],n[2]):VL;
case'e':return n[1];
case'x':return NM;
case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return x?-x:0;}
case'p':return N(ev(n[1]))/100;
case'f':return Object.hasOwn(F,n[1])?F[n[1]](n[2]):NM;
default:return bo(n[0],ev(n[1]),ev(n[2]));
}
};
function bo(op,a,b){
if(op==='&')return S(a)+S(b);
if('=<>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const o=cv(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a),y=N(b);
if(op==='/')return!y?DV:fn(x/y);
if(op==='^'){if(!x)return!y?NU:y<0?DV:0;const p=x**y;return isNaN(p)?NU:fn(p);}
return fn(op==='+'?x+y:op==='-'?x-y:x*y);
}
const fm=v=>e(v)?v.slice(1):typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return fs.map(x=>`${x.ref}\t${fm(V(x.c,x.r))}\n`).join('');
};
for(const id of rd(I).sort()){mk(O+'/'+id,{recursive:true});wf(O+'/'+id+'/values.txt',wb(rf(I+'/'+id+'/workbook.txt','utf8')));}
