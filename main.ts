import{mkdirSync as k,readdirSync as e,readFileSync as r,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor;
const[V,D,G,A,U,C,Z]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(s=>({e:s}));
const IE=v=>v?.e!==undefined;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){const t=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);const o=v=>t[i]?.[5]==v,b=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},q=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const s=x[3].replaceAll('$','').split(':'),p=at(s[0]);if(s.length<2)return['r',p[0],p[1]];const[a,b]=at(s[1]);return['R',p[0]<a?p[0]:a,p[1]<b?p[1]:b,p[0]>a?p[0]:a,p[1]>b?p[1]:b]}if(x[4]){const w=x[4].toUpperCase();if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['x'];const a=[];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a]}const e=c();i++;return e},u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:q()),p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},c=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'<><=>==');return c()}
const K=x=>isFinite(x)?x:U;
const rk=v=>v===+v?0:v?.toLowerCase?1:2;
const N=v=>{if(v===+v)return v;if(v===null)return 0;if(IE(v))return v;if(typeof v=='boolean')return v?1:0;let s=v.trim(),p=s.at(-1)=='%';if(p)s=s.slice(0,-1).trim();const n=Number(s);return/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)?p?n/100:n:V};
const T=v=>typeof v=='string'?v:v===null?'':IE(v)?v:v===true?'TRUE':v===false?'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:IE(v)?v:v===null?false:v===+v?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:V)(v.toUpperCase());
const J=(a,b)=>{if(a===null)a=b===+b?0:b?.toLowerCase?'':false;if(b===null)b=a===+a?0:a?.toLowerCase?'':false;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}const m=+a,n=+b;return m<n?-1:m>n?1:0};
const W=v=>IE(v)?v:Math.trunc(v);
function wb(t){
 const M=new Map(),o=[];
 for(const l of t.split('\n'))if(l){const i=l.indexOf('\t'),f=l.slice(0,i),s=l.slice(i+1),[c,r]=at(f),x={c,r};if(s[0]==='='){x.a=parse(s.slice(1));o.push([f,c,r])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x)}
 const F=[...M.values()].filter(x=>x.a),Y=new Set();
 for(const f of F){const s=[f.a],e=new Set();let c=0;while(s.length&&!c){const n=s.pop();if(n[0]=='r'||n[0]=='R'){const q=n[0]=='r'?[n[1],n[2],n[1],n[2]]:n.slice(1);for(const g of F)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]){if(g===f){c=1;break}if(!e.has(g)){e.add(g);s.push(g.a)}}}else if(n[0]!='l'&&n[0]!='x')s.push(...(n[0]=='b'?[n[2],n[3]]:n[0]=='f'?n[2]:[n[0]=='p'?n[1]:n[2]]))}if(c)Y.add(f)}
 const R=v=>v===null?0:v??V;
 const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return C;return x.v??(x.v=R(ev(x.a)))};
 const Q=n=>n[0]=='R'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
 const S=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(g(x,r));return o};
 const m=a=>{const o=[];for(const n of a){const q=Q(n);if(q)for(const v of S(q)){if(IE(v))return v;v===+v&&o.push(v)}else{const v=N(ev(n));if(IE(v))return v;o.push(v)}}return o};
 const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||IE(x)||rk(x)!=rk(v))continue;const z=J(x,v);if(!t&&!z)return k;if(t&&(t<0?z>=0:z<=0))f=k;else if(t)break}return f};
 const y=(a,l)=>{if(!a[0]||a[2])return V;const t=T(ev(a[0]));if(IE(t))return t;const n=a[1]?u(a[1]):1;if(IE(n))return n;return n<0?V:l?t.slice(0,n):n?t.slice(-n):''};
 const j=(a,k)=>{if(a.length^1)return V;let n=N(ev(a[0]));if(IE(n))return n;n=fl(n);if(n<61||n>2958465)return U;const q=new Date((n-25569)*864e5);return k?k<2?q.getUTCMonth()+1:q.getUTCDate():q.getUTCFullYear()};
 const u=n=>W(N(ev(n)));
 const ag=(a,f)=>{const x=m(a);return IE(x)?x:f(x,x.reduce((s,v)=>s+v,0))};
 const H={
 SUM:a=>ag(a,(x,s)=>K(s)),
 AVERAGE:a=>ag(a,(x,s)=>x.length?K(s/x.length):D),
 MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
 MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
 COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of S(q))v===+v&&n++}else{const v=ev(x);if(v===+v||typeof v=='boolean')n++;else if(v?.toLowerCase&&!IE(N(v)))n++}}return n},
 IF:a=>{if(!a[1]||a[3])return V;const c=B(ev(a[0]));return IE(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},
 VLOOKUP:a=>{if(!a[2]||a[4])return V;const v=ev(a[0]);if(IE(v))return v;if(v===null)return A;const q=Q(a[1]);if(!q)return V;const c=u(a[2]);if(IE(c))return c;const p=a[3]?B(ev(a[3])):true;if(IE(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?V:G;const k=L(v,S([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:g(q[0]+c-1,q[1]+k)},
 INDEX:a=>{if(!a[1]||a[3])return V;const q=Q(a[0]);if(!q)return V;let r=u(a[1]);if(IE(r))return r;let c=1;if(a[2]){c=u(a[2]);if(IE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?V:G;return g(q[0]+c-1,q[1]+r-1)},
 MATCH:a=>{if(!a[1]||a[3])return V;const v=ev(a[0]);if(IE(v))return v;if(v===null)return A;const q=Q(a[1]);if(!q)return V;let t=1;if(a[2]){t=u(a[2]);if(IE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;return L(v,S(q),t)+1||A},
 CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(let v of q?S(q):[ev(n)]){if(IE(v=T(v)))return v;s+=v}}return s},
 LEFT:a=>y(a,1),RIGHT:a=>y(a,0),
 LEN:a=>{if(a.length^1)return V;const t=T(ev(a[0]));return IE(t)?t:t.length},
 DATE:a=>{if(a.length-3)return V;const p=a.map(u);const e=p.find(IE);if(e)return e;const[yy,mo,d]=p;if(yy<1900||yy>9999)return U;const m=yy*12+mo-1,y=fl(m/12),q=new Date(0);q.setUTCFullYear(y,m-y*12,1);const s=q/864e5+25569+d-1;return s<61||s>2958465?U:s},
 YEAR:a=>j(a,0),MONTH:a=>j(a,1),DAY:a=>j(a,2)};
 function h(o,a,b){if(o=='&')return(s=>IE(s)?s:(t=>IE(t)?t:s+t)(T(b)))(T(a));if('<=>'.includes(o[0])){if(IE(a))return a;if(IE(b))return b;const z=J(a,b);return{'=':!z,'<>':!!z,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[o]}const x=N(a),y=N(b);if(IE(x))return x;if(IE(y))return y;if(o!='^')return o=='+'?K(x+y):o=='-'?K(x-y):o=='*'?K(x*y):y?K(x/y):D;if(!x&&!y)return U;if(!x&&y<0)return D;const z=Math.pow(x,y);return isNaN(z)?U:K(z)}
 function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return g(n[1],n[2]);if(k=='R'||k=='x')return k=='R'?V:Z;if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return IE(x)?x:-x||0}if(k=='p'){const x=N(ev(n[1]));return IE(x)?x:x/100}if(k=='f'){const f=H[n[1]];return f?f(n[2]):Z}return h(n[1],ev(n[2]),ev(n[3]))}
 const fmt=v=>IE(v)?v.e:v?.toLowerCase?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':''+v;
 return o.map(([f,c,r])=>f+'\t'+fmt(g(c,r))+'\n').join('');
}
for(const id of e(I).sort()){k(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',wb(r(I+'/'+id+'/workbook.txt','utf8')))}
