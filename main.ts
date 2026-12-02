import*as F from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const[e0,e1,e2,e3,e4,e5,e6]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>new String(c)),isE=v=>v instanceof String,fin=x=>isFinite(x)?x:e5;
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function P(s){const t=[...s.matchAll(K)];let i=0;const o=v=>t[i]?.[5]==v;
const b=(n,q)=>()=>{let a=n();while(t[i]&&q.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const p=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,d=a]=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);const q=[Math.min(a[0],d[0]),Math.min(a[1],d[1]),Math.max(a[0],d[0]),Math.max(a[1],d[1])];return[a==d?'r':'g',...q]}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')'))do{a.push(c())}while(o(',')&&i++);i++;return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['n',w]}
const e=c();i++;return e};
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:p();
const g=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};
const c=b(b(b(b(b(g,'^'),'*/'),'+-'),'&'),'=<><=>=');
return c()}
function W(s){
const M=[];
for(const l of s.split('\n')){if(!l)continue;const[f,d]=l.split('\t'),x={c:f.charCodeAt(0)-64,r:+f.slice(1),f};
if(d[0]=='=')x.a=P(d.slice(1));else x.v=d[0]=="'"?d.slice(1):d=='TRUE'?!0:d=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(d)?+d:d;
M[x.r*32+x.c]=x}
const S=M.filter(x=>x.a);
const N=(n,a)=>{if(!Array.isArray(n))return;if(n[0]=='r'||n[0]=='g')a.push(n.slice(1));else for(const e of n)if(Array.isArray(e))N(e,a)};
for(const f of S){f.q=[];N(f.a,f.q)}
const reach=(f,w,sn)=>{for(const g of S)if(w.q.some(q=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])){if(g==f)return 1;if(!sn.has(g)){sn.add(g);if(reach(f,g,sn))return 1}}return 0};
for(const f of S)if(reach(f,f,new Set()))f.i=1;
const G=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.i)return e6;if(x.v===undefined)x.v=Z(x.a)??0;return x.v};
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const n2=v=>{if(typeof v!='string')return typeof v=='number'?v:v===null?0:isE(v)?v:v?1:0;const m=NT.exec(v);return m?m[4]=='%'?+m[1]/100:+m[1]:e1};
const t2=v=>{if(typeof v!='number')return typeof v=='string'?v:v===null?'':isE(v)?v:v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))};
const b2=v=>{if(typeof v!='string')return typeof v=='boolean'?v:isE(v)?v:v===null?!1:v!==0;return/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:e1};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(a,b)=>a===null?(typeof b=='number'?0:typeof b=='string'?'':!1):a;
const o2=(a,b)=>{a=bl(a,b);b=bl(b,a);const q=rk(a)-rk(b);if(q)return q<0?-1:1;if(rk(a)==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'||n[0]=='r'?n.slice(1):null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=o2(x,v);if(t==0&&o==0)return k;if(t){if(t>0?o<=0:o>=0)f=k;else break}}return f};
const wh=v=>isE(v)?v:Math.trunc(v),wn=x=>wh(n2(Z(x)));
const am=(a,m)=>{const x=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(isE(v))return v;typeof v=='number'&&x.push(v)}}else{const v=n2(Z(n));if(isE(v))return v;x.push(v)}};let s=0,r=x.length?x[0]:0;for(const v of x){s+=v;if(m==2?v<r:m==3&&v>r)r=v}return m==1?x.length?fin(s/x.length):e0:m>1?r:fin(s)};
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const J={__proto__:null,
SUM:a=>am(a,0),AVERAGE:a=>am(a,1),MIN:a=>am(a,2),MAX:a=>am(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))n+=typeof v=='number';continue}const v=Z(x);n+=v===null||isE(v)?0:typeof v=='string'?+!isE(n2(v)):1}return n},
IF:a=>{const c=b2(Z(a[0]));if(isE(c))return c;return c?Z(a[1]):a.length==3?Z(a[2]):!1},
VLOOKUP:a=>{const v=Z(a[0]);if(isE(v))return v;if(v===null)return e4;const q=rc(a[1]);if(!q)return e1;const c=wn(a[2]);if(isE(c))return c;const p=a.length==4?b2(Z(a[3])):!0;if(isE(p))return p;if(c<1)return e1;if(c>q[2]-q[0]+1)return e2;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?e4:G(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return e1;let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return e1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return e2;return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=Z(a[0]);if(isE(v))return v;if(v===null)return e4;const q=rc(a[1]);if(!q)return e1;let t=1;if(a.length==3){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return e4;const k=lk(v,co(q),t);return k<0?e4:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[Z(x)]){const t=t2(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=t2(Z(a[0]));return isE(t)?t:t.length},
DATE:a=>{const p=a.map(wn),e=p.find(isE);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return e5;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?e5:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=t2(Z(a[0]));if(isE(t))return t;const n=a.length==2?wn(a[1]):1;if(isE(n))return n;if(n<0)return e1;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){let n=n2(Z(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return e5;const d=new Date(864e5*(n-25569));return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function Z(n){switch(n[0]){
case'l':return n[1];case'r':return G(n[1],n[2]);case'g':case'n':return n[0]=='g'?e1:e3;
case'u':{const v=Z(n[2]);if(n[1]=='+')return v;const x=n2(v);return isE(x)?x:-x||0}
case'p':{const x=n2(Z(n[1]));return isE(x)?x:x/100}
case'f':{const r=AR[n[1]];if(r&&(n[2].length<(r/10|0)||n[2].length>r%10))return e1;return J[n[1]]?J[n[1]](n[2]):e3}
case'b':{const o=n[1],a=Z(n[2]),b=Z(n[3]);
if(o=='&'){const s=t2(a);if(isE(s))return s;const t=t2(b);return isE(t)?t:s+t}
if('=<><=>='.includes(o)){if(isE(a))return a;if(isE(b))return b;const q=o2(a,b);return{'=':q==0,'<>':q!=0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o]}
const x=n2(a);if(isE(x))return x;const y=n2(b);if(isE(y))return y;
if(o=='^'){if(x==0&&y==0)return e5;if(x==0&&y<0)return e0;const p=Math.pow(x,y);return isNaN(p)?e5:fin(p)}
const r={'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o];return o=='/'&&y==0?e0:fin(r)}}}
return S.map(x=>x.f+'\t'+(v=>isE(v)?''+v:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0))(G(x.c,x.r))+'\n').join('')}
for(const d of F.readdirSync(I)){const p=O+'/'+d;F.mkdirSync(p,{recursive:!0});F.writeFileSync(p+'/values.txt',W(F.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
