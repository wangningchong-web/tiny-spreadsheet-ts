import*as fs from'node:fs';
let at;
const[DIV,VAL,REF,NAM,NA,NUM,CIR]=['DIV/0!','VALUE!','REF!','NAME?','N/A','NUM!','CIRC!'].map(c=>({e:'#'+c})),th=v=>{if(v&&v.e)throw v;return v;},fin=x=>isFinite(x)?x:NUM,tn=v=>typeof v==='number',tg=v=>typeof v==='string',tb=v=>typeof v==='boolean';
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},parse=(src,refs)=>{
let pos=0,cur;
const adv=()=>{TOK.lastIndex=pos;cur=TOK.exec(src);if(cur)pos=TOK.lastIndex;else if(pos<=src.length){pos++;cur=[,,,,,,,'~'];}};
adv();
const isOp=v=>cur&&cur[8]===v,ex=min=>{
let a;const t=cur;
if(isOp('-')||isOp('+')){adv();const s=t[8],b=ex(6);a=s==='+'?b:()=>-tN(b())||0;}
else if(t[1]!==undefined||t[2]!==undefined){adv();const v=t[1]!==undefined?+t[1]:t[2].slice(1,-1).replaceAll('""','"');a=()=>v;}
else if(t[3]!==undefined){
adv();const x=t[3].charCodeAt(0)-64,y=+t[4],u=t[5]===undefined?x:t[5].charCodeAt(0)-64,w=t[5]===undefined?y:+t[6],r=[x<u?x:u,y<w?y:w,x>u?x:u,y>w?y:w];
refs.push(r);a=t[5]===undefined?()=>cv(x,y):()=>th(VAL);a.r=r;
}else if(t[7]!==undefined){
adv();const nm=t[7].toUpperCase();
if(isOp('(')){adv();const g=[];while(!isOp(')')){g.push(ex(1));if(isOp(','))adv();}adv();a=()=>FN[nm]?FN[nm](g):th(NAM);}
else a=nm==='TRUE'?()=>true:nm==='FALSE'?()=>false:()=>th(NAM);
}
else{adv();a=ex(1);adv();}
while(isOp('%')){adv();const b=a;a=()=>tN(b())/100;}
while(cur&&PR[cur[8]]>=min){const op=cur[8];adv();const l=a,r=ex(PR[op]+1);a=()=>{const A=l(),B=r();if(op==='&')return tT(A)+tT(B);if(PR[op]===1){th(A);th(B);const o=od(A,B);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=tN(A),y=tN(B);if(op==='/')return y===0?th(DIV):fin(x/y);if(op==='^'){if(x===0&&y<=0)throw y===0?NUM:DIV;const p=x**y;return p!==p?th(NUM):fin(p);}return fin(op==='+'?x+y:op==='-'?x-y:x*y);};}
return a;
};
return ex(1);

},EP=-2209161600000,NRE=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,tN=v=>tn(v)?v:v===null?0:tb(v)?(v?1:0):(m=>m===null?th(VAL):m[5]==='%'?+m[1]/100:+m[1])(NRE.exec(th(v))),tT=v=>tg(v)?v:v===null?'':tb(v)?(v?'TRUE':'FALSE'):+th(v).toPrecision(15)+'',tB=v=>tb(v)?v:v===null?false:tn(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:th(VAL))(th(v).toUpperCase()),tI=v=>Math.trunc(tN(v)),rk=v=>tn(v)?0:tg(v)?1:2,z=(v,o)=>v??(o===null?null:tn(o)?0:tg(o)?'':false),od=(a,b)=>{a=z(a,b);b=z(b,a);if(a===null)return 0;const x=rk(a),y=rk(b),p=x===1?a.toLowerCase():+a,q=x===1?b.toLowerCase():+b;return x!==y?x-y:p<q?-1:p>q?1:0;};
const cv=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x.f||x.v!==undefined)return x.v;if(x.cy)return CIR;try{x.v=x.a();}catch(e){if(!(e&&e.e))throw e;x.v=e;}return x.v;},co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;},vals=(g,num)=>{const o=[];for(const a of g){const q=a.r;if(q)for(const v of co(q)){if(num){th(v);if(tn(v))o.push(v);}else o.push([v,1]);}else{let v;try{v=a();}catch(e){v=e;}o.push(num?tN(v):[v,0]);}}return o;},lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x===null||(x&&x.e)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const ac=(g,a,b)=>{if(g.length<a||g.length>b)throw VAL;},sd=(g,lf)=>{ac(g,1,2);const t=tT(g[0]()),n=g.length===2?tI(g[1]()):1;if(n<0)throw VAL;return lf?t.slice(0,n):n===0?'':t.slice(-n);},sr=n=>{if(n<61||n>2958465)throw NUM;return n;},pt=(g,k)=>{ac(g,1,1);const d=new Date(EP+sr(Math.floor(tN(g[0]())))*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k===1?1:0);},mm=(g,f)=>{const x=vals(g,1);return x.length?x.reduce((m,v)=>f(v,m)?v:m):0;},vq=g=>{const v=th(g[0]());if(v===null)throw NA;const q=g[1].r;if(!q)throw VAL;return[v,q];},FN={
SUM:g=>fin(vals(g,1).reduce((s,v)=>s+v,0)),
AVERAGE:g=>{const x=vals(g,1);return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):DIV;},
MIN:g=>mm(g,(v,m)=>v<m),MAX:g=>mm(g,(v,m)=>v>m),
COUNT:g=>vals(g).filter(([v,r])=>r?tn(v):tn(v)||tb(v)||(tg(v)&&NRE.test(v))).length,
IF:g=>(ac(g,2,3),tB(g[0]())?g[1]():g.length===3?g[2]():false),
VLOOKUP:g=>{ac(g,3,4);const[v,q]=vq(g),col=tI(g[2]()),ap=g.length===4?tB(g[3]()):true;if(col<1)throw VAL;if(col>q[2]-q[0]+1)throw REF;const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)throw NA;return cv(q[0]+col-1,q[1]+k);},
INDEX:g=>{ac(g,2,3);const q=g[0].r;if(!q)throw VAL;let row=tI(g[1]()),col=1;if(g.length===3)col=tI(g[2]());else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)throw VAL;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)throw REF;return cv(q[0]+col-1,q[1]+row-1);},
MATCH:g=>{ac(g,2,3);const[v,q]=vq(g),t=g.length===3?Math.sign(tI(g[2]())):1;if(q[1]!==q[3]&&q[0]!==q[2])throw NA;const k=lk(v,co(q),t);if(k<0)throw NA;return k+1;},
CONCAT:g=>vals(g).map(([v])=>tT(v)).join(''),
LEFT:g=>sd(g,1),RIGHT:g=>sd(g,0),
LEN:g=>(ac(g,1,1),tT(g[0]()).length),
DATE:g=>{ac(g,3,3);const[y,m,d]=g.map(q=>tI(q()));if(y<1900||y>9999)throw NUM;return sr((Date.UTC(y,m-1,d)-EP)/864e5);},
YEAR:g=>pt(g,0),MONTH:g=>pt(g,1),DAY:g=>pt(g,2),
},fm=v=>v&&v.e?v.e:tb(v)?(v?'TRUE':'FALSE'):tg(v)?JSON.stringify(v):v===null?'0':v+'',{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of fs.readdirSync(I)){
const cs=[...fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').matchAll(/^([A-Z])(\d+)\t(.*)$/gm)].map(m=>({ref:m[1]+m[2],c:m[1].charCodeAt(0)-64,r:+m[2],t:m[3]}));
at={};
for(const x of cs){const f=x.t[0]==='=',refs=[];at[x.r*32+x.c]={...x,f,a:f&&parse(x.t.slice(1),refs),refs,v:f?undefined:x.t[0]==="'"?x.t.slice(1):x.t==='TRUE'?true:x.t==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x.t)?+x.t:x.t};}
const dfs=f=>{f.col=1;for(const[c1,r1,c2,r2]of f.refs)for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){const g=at[r*32+c];if(!g||!g.f)continue;if(g.col===1){for(let x=f;x!==g;x=x.par)x.cy=1;g.cy=1;}else if(!g.col){g.par=f;dfs(g);}}f.col=2;};
for(const f of Object.values(at))if(f.f&&!f.col)dfs(f);
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',cs.filter(x=>x.t[0]==='=').map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join(''));
}
