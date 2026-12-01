import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=Date.UTC(1899,11,30);
const isE=v=>v&&typeof v=='object'&&typeof v.e=='string',F=c=>({e:c}),fin=x=>Number.isFinite(x)?x:F('#NUM!');
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const t=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]==v,bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const r=x[3].replaceAll('$','').split(':').map(at),a=r[0],b=r[1]||a;return['g',{c1:Math.min(a[0],b[0]),r1:Math.min(a[1],b[1]),c2:Math.max(a[0],b[0]),r2:Math.max(a[1],b[1])},r.length<2?1:0]}
if(x[4]){const w=x[4].toUpperCase();if(!op('('))return['l',w=='TRUE'?true:w=='FALSE'?false:F('#NAME?')];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
function wb(text){const C=new Map(),ord=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};
if(s[0]=='='){x.a=parse(s.slice(1));ord.push(ref)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const get=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:x.b?F('#CIRC!'):x.v!==undefined?x.v:(x.b=1,x.v=ev(x.a)??0,x.b=0,x.v)};
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(isE(v))return v;if(typeof v=='boolean')return v?1:0;return/^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?\s*%?\s*$/.test(v)?Number(v.trim().replace(/%$/,''))/(v.includes('%')?100:1):F('#VALUE!')};
const T=v=>typeof v=='string'?v:v==null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v==null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:F('#VALUE!')};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{const z=(v,w)=>v==null?[0,'',false][R(w)]:v;a=z(a,b);b=z(b,a);const x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const W=v=>isE(v)?v:Math.trunc(v);
const Q=n=>n[0]=='g'?n[1]:null;
const cs=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=Q(n);if(q)for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}else{const v=N(ev(n));if(isE(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||R(x)!=R(v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const side=(a,l)=>{const t=T(ev(a[0]));if(isE(t))return t;const n=a.length==2?W(N(ev(a[1]))):1;if(isE(n))return n;if(n<0)return F('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{let n=N(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return F('#NUM!');const d=new Date(E+n*864e5);return d[['getUTCFullYear','getUTCMonth','getUTCDate'][k]]()+(k==1)};
const G=(a,b,f)=>x=>x.length<a||x.length>b?F('#VALUE!'):f(x);
const Z=f=>a=>{const x=nums(a);return isE(x)?x:f(x)};
const FN={
SUM:Z(x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:Z(x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):F('#DIV/0!')),
MIN:Z(x=>x.reduce((m,y)=>y<m?y:m,x.length?x[0]:0)),
MAX:Z(x=>x.reduce((m,y)=>y>m?y:m,x.length?x[0]:0)),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of cs(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!isE(N(v))))n++}return n},
IF:G(2,3,a=>{const c=B(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false}),
VLOOKUP:G(3,4,a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return F('#N/A');const q=Q(a[1]);if(!q)return F('#VALUE!');const c=W(N(ev(a[2])));if(isE(c))return c;const p=a.length==4?B(ev(a[3])):true;if(isE(p))return p;if(c<1)return F('#VALUE!');if(c>q.c2-q.c1+1)return F('#REF!');const k=look(v,cs({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?F('#N/A'):get(q.c1+c-1,q.r1+k)}),
INDEX:G(2,3,a=>{const q=Q(a[0]);if(!q)return F('#VALUE!');let r=W(N(ev(a[1])));if(isE(r))return r;let c=1;if(a.length==3){c=W(N(ev(a[2])));if(isE(c))return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return F('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return F('#REF!');return get(q.c1+c-1,q.r1+r-1)}),
MATCH:G(2,3,a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return F('#N/A');const q=Q(a[1]);if(!q)return F('#VALUE!');let t=1;if(a.length==3){t=W(N(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return F('#N/A');const k=look(v,cs(q),t);return k<0?F('#N/A'):k+1}),
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);if(q)for(const v of cs(q)){const t=T(v);if(isE(t))return t;s+=t}else{const t=T(ev(x));if(isE(t))return t;s+=t}}return s},
LEFT:G(1,2,a=>side(a,1)),RIGHT:G(1,2,a=>side(a,0)),
LEN:G(1,1,a=>{const t=T(ev(a[0]));return isE(t)?t:t.length}),
DATE:G(3,3,a=>{const p=a.map(x=>W(N(ev(x))));for(const v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return F('#NUM!');const s=(Date.UTC(p[0],p[1]-1,p[2])-E)/864e5;return s<61||s>2958465||s!=s?F('#NUM!'):s}),
YEAR:G(1,1,a=>part(a,0)),MONTH:G(1,1,a=>part(a,1)),DAY:G(1,1,a=>part(a,2))};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?get(n[1].c1,n[1].r1):F('#VALUE!');
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return isE(x)?x:x==0?0:-x}
if(k=='p'){const x=N(ev(n[1]));return isE(x)?x:x/100}
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):F('#NAME?')}
return bin(n[1],ev(n[2]),ev(n[3]))}
function bin(op,a,b){
if(op=='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t}
if(op[0]>'/'&&op[0]<'^'){if(isE(a))return a;if(isE(b))return b;const o=O(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(op=='/')return y==0?F('#DIV/0!'):fin(x/y);
if(op=='^'){if(x==0&&y==0)return F('#NUM!');if(x==0&&y<0)return F('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?F('#NUM!'):fin(p)}
return fin(op=='+'?x+y:op=='-'?x-y:x*y)}
const fmt=v=>isE(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':String(v||0);
return ord.map(ref=>{const[c,r]=at(ref);return ref+'\t'+fmt(get(c,r))+'\n'}).join('')}
for(const id of readdirSync(I).sort()){const d=O+'/'+id;mkdirSync(d,{recursive:true});writeFileSync(d+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
