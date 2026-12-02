import fs from'node:fs';
const E=x=>({e:x}),I=v=>v&&v.e;
const _V=E('#VALUE!'),_D=E('#DIV/0!'),_A=E('#N/A'),_U=E('#NUM!'),_R=E('#REF!'),_N=E('#NAME?');
const N=x=>x-x===0?x:_U;
const K=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const G=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const X=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:])/g;
const k=s=>{let o=[];for(let m of s.matchAll(X))o.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);return o};
const p=s=>{let t=k(s),i=0,S=[],T=[];
const q=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const Q='=<>&+-*/^',P='111233445';
const r=()=>{let v=t[i++];
if(v[0]=='n'||v[0]=='s')return['l',v[1]];
if(v[0]=='r'){let A=G(v[1]),n=['r',A[0],A[1]];S.push(n);if(q(':')){i++;let z=t[i++],C=G(z[1]);n=['g',Math.min(A[0],C[0]),Math.min(A[1],C[1]),Math.max(A[0],C[0]),Math.max(A[1],C[1])];T.push(n)}return n}
if(v[0]=='w'){if(q('(')){i++;let a=[];if(!q(')')){a.push(c());for(;q(',');){i++;a.push(c())}}i++;return['f',v[1],a]}return v[1]=='TRUE'?['l',!0]:v[1]=='FALSE'?['l',!1]:['n',v[1]]}
if(v[0]=='o'&&v[1]=='('){let e=c();i++;return e}};
const u=()=>q('-')||q('+')?['u',t[i++][1],u()]:r();
const w=()=>{let a=u();for(;q('%');){i++;a=['p',a]}return a};
const c=(d=0)=>{let a=w();for(;t[i]&&t[i][0]=='o'&&+P[Q.indexOf(t[i][1][0])]>d;){let o=t[i++][1];a=['b',o,a,c(+P[Q.indexOf(o[0])])]}return a};
return[c(),S,T]};
let W,Z;
const S=c=>{W=new Map;for(let l of c){let f=l[2][0]=='=';let z=f?p(l[2].slice(1)):[0,0,0];W.set(l[1]*32+l[0],[l[0],l[1],f,f?z[0]:K(l[2]),z[1],z[2]])}
let m=[...W.values()].filter(x=>x[2]);
const q=f=>{let o=new Set;for(let t of f[4]){let y=W.get(t[2]*32+t[1]);if(y&&y[2])o.add(y)}for(let u of f[5])for(let y of m)if(!(y[0]<u[1]||y[0]>u[3]||y[1]<u[2]||y[1]>u[4]))o.add(y);return o};
Z=new Set;for(let f of m){let s=new Set(q(f));for(let x of s)for(let y of q(x))s.add(y);if(s.has(f))Z.add(f)}};
const V=(c,r)=>{let x=W.get(r*32+c);if(!x||!x[2])return x?x[3]:null;if(Z.has(x))return E('#CIRC!');x[2]=0;x[3]=v(e(x[3]));return x[3]};
const v=x=>x===null?0:x;
const M=/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i;
const $=v=>{if(typeof v=='number'||v===null)return v||0;if(I(v))return v;if(typeof v=='boolean')return v?1:0;let m=M.exec(v);return m?m[4]?+m[1]/100:+m[1]:_V};
const b=v=>typeof v=='string'?v:v===null?'':I(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(Number(v.toPrecision(15))||0);
const C=v=>{if(typeof v=='boolean')return v;if(I(v))return v;if(v===null||typeof v=='number')return!!v;return/^(true|false)$/i.test(v)?/^t/i.test(v):_V};
const r=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const H=(a,b)=>a===null?typeof b=='number'?0:typeof b=='string'?'':!1:a;
const g=(x,y)=>{x=H(x,y);y=H(y,x);let a=r(x),b=r(y);if(a!=b)return a<b?-1:1;if(a==1){x=x.toLowerCase();y=y.toLowerCase();return x<y?-1:x>y?1:0}return+x<+y?-1:+x>+y?1:0};
const R=t=>t[0]=='g'?t:t[0]=='r'?['g',t[1],t[2],t[1],t[2]]:0;
const L=q=>{let o=[];for(let y=q[2];y<=q[4];y++)for(let x=q[1];x<=q[3];x++)o.push(V(x,y));return o};
const A=t=>{let o=[];for(let x of t){let q=R(x);if(q){for(let v of L(q)){if(I(v))return v;if(typeof v=='number')o.push(v)}}else{let v=$(e(x));if(I(v))return v;o.push(v)}}return o};
const J=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||v===null||I(x)||I(v)||r(x)!=r(v))continue;let s=g(x,v);if(t===0){if(s===0)return k}else if(t===1?s<=0:s>=0)f=k;}return f};
const j=(a,x,y)=>a.length>=x&&a.length<=y;
const y=x=>{let v=$(e(x));return I(v)?v:Math.trunc(v)};
const s=x=>x.reduce((a,b)=>a+b,0);
const w=(a,k)=>{let x=A(a);if(I(x))return x;let m=x.length?x[0]:0;for(let v of x)if(k?v>m:v<m)m=v;return m};
const U={
SUM:a=>{let x=A(a);return I(x)?x:N(s(x))},
AVERAGE:a=>{let x=A(a);return I(x)?x:x.length?N(s(x)/x.length):_D},
MIN:a=>w(a,0),MAX:a=>w(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=R(x);if(q){for(let v of L(q))if(typeof v=='number')n++;continue}let v=e(x);if(v===+v||typeof v=='boolean'||typeof v=='string'&&!I($(v)))n++}return n},
IF:a=>{if(!j(a,2,3))return _V;let c=C(e(a[0]));return I(c)?c:c?e(a[1]):a.length==3?e(a[2]):!1},
VLOOKUP:a=>{if(!j(a,3,4))return _V;let v=e(a[0]);if(I(v))return v;if(v===null)return _A;let q=R(a[1]);if(!q)return _V;let s=y(a[2]);if(I(s))return s;let t=a.length==4?C(e(a[3])):!0;if(I(t))return t;if(s<1)return _V;if(s>q[3]-q[1]+1)return _R;let k=J(v,L([q[0],q[1],q[2],q[1],q[4]]),t?1:0);return k<0?_A:V(q[1]+s-1,q[2]+k)},
INDEX:a=>{if(!j(a,2,3))return _V;let q=R(a[0]);if(!q)return _V;let r=y(a[1]);if(I(r))return r;let c=1;if(a.length==3){c=y(a[2]);if(I(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return _V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return _R;return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!j(a,2,3))return _V;let v=e(a[0]);if(I(v))return v;if(v===null)return _A;let q=R(a[1]);if(!q)return _V;let t=1;if(a.length==3){t=y(a[2]);if(I(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return _A;let k=J(v,L(q),t);return k<0?_A:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=R(x);for(let v of q?L(q):[e(x)]){let t=b(v);if(I(t))return t;s+=t}}return s},
LEFT:a=>z(a,1),RIGHT:a=>z(a,0),
LEN:a=>{if(!j(a,1,1))return _V;let t=b(e(a[0]));return I(t)?t:t.length},
DATE:a=>{if(!j(a,3,3))return _V;let p=a.map(y);for(let v of p)if(I(v))return v;let[Y,M,D]=p;if(Y<1900||Y>9999)return _U;let s=Math.round((Date.UTC(Y,M-1,D)+2209161600000)/864e5);return s>=61&&s<=2958465?s:_U},
YEAR:a=>Q(a,0),MONTH:a=>Q(a,1),DAY:a=>Q(a,2)};
const z=(s,l)=>{if(!j(s,1,2))return _V;let t=b(e(s[0]));if(I(t))return t;let n=s.length==2?y(s[1]):1;if(I(n))return n;if(n<0)return _V;return l?t.slice(0,n):n?t.slice(-n):''};
const Q=(s,k)=>{if(!j(s,1,1))return _V;let n=$(e(s[0]));if(I(n))return n;n=Math.floor(n);if(n<61||n>2958465)return _U;let t=new Date(n*864e5-2209161600000);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const e=n=>{switch(n[0]){
case'l':return n[1];case'r':return V(n[1],n[2]);case'g':return _V;case'n':return _N;
case'u':{let v=e(n[2]);let x=$(v);return I(x)?x:n[1]=='+'?x:-x||0}
case'p':{let x=$(e(n[1]));return I(x)?x:x/100}
case'f':return Object.hasOwn(U,n[1])?U[n[1]](n[2]):_N;
case'b':return B(n[1],e(n[2]),e(n[3]))}};
const B=(o,x,y)=>{if(o=='&'){let s=b(x);if(I(s))return s;let t=b(y);return I(t)?t:s+t}
if('=<>'.includes(o[0])){if(I(x))return x;if(I(y))return y;let q=g(x,y);return o=='='?q==0:o=='<>'?q!=0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0}
let u=$(x);if(I(u))return u;let w=$(y);if(I(w))return w;
if(o=='+'||o=='-'||o=='*')return N(o=='+'?u+w:o=='-'?u-w:u*w);
if(o=='/')return w===0?_D:N(u/w);
if(u===0&&w===0)return _U;if(u===0&&w<0)return _D;
let q=u**w;return q!==q?_U:N(q)};
const f=v=>I(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
for(let d of fs.readdirSync('/input')){let c=[];for(let l of fs.readFileSync('/input/'+d+'/workbook.txt','utf8').split('\n')){if(!l)continue;let t=l.indexOf('\t'),Y=l.slice(0,t),Z=G(Y);c.push([Z[0],Z[1],l.slice(t+1),Y])}S(c);fs.mkdirSync('/output/'+d,{recursive:!0});fs.writeFileSync('/output/'+d+'/values.txt',c.filter(x=>x[2][0]=='=').map(x=>x[3]+'\t'+f(V(x[0],x[1]))+'\n').join(''))}
