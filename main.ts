import f from'node:fs';
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),
T=k=>{throw E[k]},
Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
TK=/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![\w.(])|[A-Za-z_][\w.]*|<>|<=|>=|\S/g,
RF=/^\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?$/,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
H=(c,r)=>String.fromCharCode(c)+r,
U=x=>Number.isFinite(x)?x:T(5),
I=process.env.MAKEFUN_INPUT_DIR??'/input',
O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const d of f.readdirSync(I).sort()){
const F={},C={},D={},Y={},L=[];
for(const l of f.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n')){
if(!l)continue;
const i=l.indexOf('\t'),k=l.slice(0,i),s=l.slice(i+1);
if(s[0]=='='){F[k]=s.slice(1).match(TK)||[];L.push(k)}
else C[k]=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
}
const cl=([a,b,c,e])=>{const o=[];for(let r=b;r<=e;r++)for(let x=a;x<=c;x++)o.push(H(x,r));return o},
pr=t=>{const m=RF.exec(t);if(!m)return;const a=m[1].charCodeAt(0),b=+m[2],c=m[3]?m[3].charCodeAt(0):a,e=m[4]?+m[4]:b;return m[3]?[Math.min(a,c),Math.min(b,e),Math.max(a,c),Math.max(b,e)]:[a,b,a,b,m[1]+m[2]]};
for(const k of L){
const o=new Set(),ts=F[k];
for(let i=0;i<ts.length;i++){const q=ts[i+1]!='('&&pr(ts[i]);if(q)for(const j of cl(q))if(j in F)o.add(j)}
D[k]=[...o]
}
for(const s of L){
const v={},st=[...D[s]];
while(st.length){const u=st.pop();if(u==s){Y[s]=1;break}if(!v[u]){v[u]=1;st.push(...D[u])}}
}
const G=k=>{
if(k in C){const v=C[k];if(v?.E)throw v.E;return v}
if(!(k in F))return null;
if(Y[k]){C[k]={E:E[6]};throw E[6]}
try{const v=V(ev(F[k]));return C[k]=v===null?0:v}catch(e){C[k]={E:e};throw e}
},
V=x=>x?.pop?x[4]?G(x[4]):T(1):x,
N=v=>{v=V(v);const t=typeof v;if(t=='number')return v;if(v===null)return 0;if(t<'c')return+v;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:T(1)},
S=v=>{v=V(v);const t=typeof v;return t>'p'?v:v===null?'':t<'c'?v?'TRUE':'FALSE':v?''+ +v.toPrecision(15):'0'},
B=v=>{v=V(v);const t=typeof v;if(t<'c')return v;if(v===null)return false;if(t=='number')return!!v;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:T(1)},
W=v=>Math.trunc(N(v)),
K=(a,b)=>{
if(a===null&&b===null)return 0;
if(a===null)a=typeof b<'c'?false:typeof b>'p'?'':0;
else if(b===null)b=typeof a<'c'?false:typeof a>'p'?'':0;
const x=typeof a<'c'?2:typeof a>'p'?1:0,y=typeof b<'c'?2:typeof b>'p'?1:0;
if(x!=y)return x-y;
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0
},
R=g=>{let q;try{q=g()}catch{}return q?.pop?q:T(1)},
LK=(v,ks,t)=>{
let r=-1;
for(let i=0;i<ks.length;i++){
let x;try{x=G(ks[i])}catch{continue}
if(x===null||typeof x!=typeof v)continue;
const o=K(x,v);
if(!t){if(!o)return i}else if(t>0?o<=0:o>=0)r=i;else break
}
return r
},
ns=a=>{const o=[];for(const g of a){const x=g();if(x?.pop){for(const k of cl(x)){const v=G(k);if(typeof v=='number')o.push(v)}}else o.push(N(x))}return o},
ar=(a,l,h=l)=>{if(a.length<l||a.length>h)T(1)},
lr=(a,r)=>{ar(a,1,2);const s=S(a[0]()),n=a[1]?W(a[1]()):1;return n<0?T(1):r?n?s.slice(-n):'':s.slice(0,n)},
dp=(a,w)=>{ar(a,1);const n=Math.floor(N(a[0]()));if(n<61||n>2958465)T(5);return+new Date((n-25569)*864e5).toISOString().split(/\D/)[w]},
FN={
SUM:a=>U(ns(a).reduce((s,x)=>s+x,0)),
AVERAGE:a=>{const x=ns(a);return x.length?U(x.reduce((s,v)=>s+v,0)/x.length):T(0)},
MIN:a=>{const x=ns(a);return x.length?x.reduce((m,v)=>v<m?v:m):0},
MAX:a=>{const x=ns(a);return x.length?x.reduce((m,v)=>v>m?v:m):0},
COUNT:a=>{let n=0;for(const g of a){let x;try{x=g()}catch{continue}if(x?.pop){for(const k of cl(x))try{if(typeof G(k)=='number')n++}catch{}}else if(typeof x!='string'||NR.test(x))if(x!==null)n++}return n},
IF:a=>{ar(a,2,3);return B(a[0]())?V(a[1]()):a[2]?V(a[2]()):false},
VLOOKUP:a=>{ar(a,3,4);const v=V(a[0]());if(v===null)T(4);const q=R(a[1]),c=W(a[2]()),p=a[3]?B(a[3]()):true;if(c<1)T(1);if(c>q[2]-q[0]+1)T(2);const k=LK(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?T(4):G(H(q[0]+c-1,q[1]+k))},
INDEX:a=>{ar(a,2,3);const q=R(a[0]);let r=W(a[1]()),c=a[2]?W(a[2]()):1;if(!a[2]&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)T(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T(2);return G(H(q[0]+c-1,q[1]+r-1))},
MATCH:a=>{ar(a,2,3);const v=V(a[0]());if(v===null)T(4);const q=R(a[1]),t=a[2]?Math.sign(W(a[2]())):1;if(q[1]!=q[3]&&q[0]!=q[2])T(4);const k=LK(v,cl(q),t);return k<0?T(4):k+1},
CONCAT:a=>{let s='';for(const g of a){const x=g();if(x?.pop)for(const k of cl(x))s+=S(G(k));else s+=S(x)}return s},
LEFT:a=>lr(a,0),RIGHT:a=>lr(a,1),LEN:a=>{ar(a,1);return S(a[0]()).length},
DATE:a=>{ar(a,3);const y=W(a[0]()),m=W(a[1]()),e=W(a[2]());if(y<1900||y>9999)T(5);const s=Date.UTC(y,m-1,e)/864e5+25569;return s>=61&&s<=2958465?s:T(5)},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)
},
ev=ts=>{
let i=0;
const u=()=>{
const t=ts[i++];
if(t=='+'||t=='-'){const a=u();return()=>t=='+'?V(a()):-N(a())||0}
if(t=='('){const e=P(1);i++;return e}
if(t[0]=='"'){const s=t.slice(1,-1).replaceAll('""','"');return()=>s}
if(+t>=0){const n=+t;return()=>n}
if(ts[i]=='('){const fn=Object.hasOwn(FN,t.toUpperCase())&&FN[t.toUpperCase()],a=[];i++;if(ts[i]!=')'){a.push(P(1));while(ts[i]==','){i++;a.push(P(1))}}i++;return()=>fn?fn(a):T(3)}
const q=pr(t);if(q)return()=>q;
const up=t.toUpperCase();return up=='TRUE'?()=>true:up=='FALSE'?()=>false:()=>T(3)
},
pf=()=>{let a=u();while(ts[i]=='%'){i++;const p=a;a=()=>N(p())/100}return a},
P=mp=>{
let a=pf();
while(Q[ts[i]]>=mp){
const op=ts[i++],b=P(Q[op]+1),p=a;
a=()=>{
if(op=='&')return S(p())+S(b());
if(Q[op]==1){const o=K(V(p()),V(b()));return op=='='?!o:op=='<>'?!!o:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=N(p()),y=N(b());
return op=='+'?U(x+y):op=='-'?U(x-y):op=='*'?U(x*y):op=='/'?y?U(x/y):T(0):!x&&!y?T(5):!x&&y<0?T(0):U(x**y)
}
}
return a
};
return P(1)()
};
f.mkdirSync(O+'/'+d,{recursive:true});
f.writeFileSync(O+'/'+d+'/values.txt',L.map(k=>{let s;try{const v=G(k);s=typeof v<'c'?v?'TRUE':'FALSE':typeof v>'p'?JSON.stringify(v):''+(v||0)}catch(e){s=e}return k+'\t'+s+'\n'}).join(''))
}
