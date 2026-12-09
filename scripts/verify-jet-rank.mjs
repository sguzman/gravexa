// Independent verifier: exact rational arithmetic, polynomial inverse-distance lift.
// Input: research/jet-rank.json. No external packages.
function verify(prior){
 const gcd=(a,b)=>{a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t}return a};
 const F=(n,d=1n)=>{if(!n)return [0n,1n];if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
 const Z=F(0n),O=F(1n);
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
 const neg=a=>[-a[0],a[1]];
 const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
 const scalar=(n,d=1)=>F(BigInt(n),BigInt(d));
 const C=x=>[x,...Array(12).fill(Z)],J=(x,i)=>C(x).map((z,j)=>j===i+1?O:z);
 const plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
 const times=(a,b)=>a.map((x,i)=>i?add(mul(x,b[0]),mul(a[0],b[i])):mul(x,b[0]));
 const scale=(a,b)=>a.map(x=>mul(x,b));
 const minus=(a,b)=>plus(a,scale(b,scalar(-1)));
 const zero=()=>C(Z);
 const conv=(a,b,n)=>Array.from({length:n+1},(_,k)=>Array.from({length:k+1},(_,j)=>times(a[j],b[k-j])).reduce(plus,zero()));
 const edges=[[0,1],[0,2],[1,2]];
 function compute(m,p,v,dist){
  let r=[p.map((a,i)=>a.map((x,c)=>i?J(scalar(x),(i-1)*3+c):C(scalar(x))))],w=[v.map((a,i)=>a.map((x,c)=>i?J(scalar(x),6+(i-1)*3+c):C(scalar(x))))];
  let u=[edges.map(([i,j],e)=>{let d=r[0][j].map((x,c)=>minus(x,r[0][i][c])),q=d.map(x=>times(x,x)).reduce(plus,zero());return [scalar(1,dist[e]),...q.slice(1).map(x=>mul(x,scalar(-1,2*dist[e]**3)))]})];
  for(let n=0;n<10;n++){
   let acc=Array.from({length:3},()=>Array.from({length:3},zero)),du=[];
   for(let e=0;e<3;e++){
    let [i,j]=edges[e],z=u.map(a=>a[e]),z3=conv(conv(z,z,n),z,n),dh=Array.from({length:n+1},zero);
    for(let c=0;c<3;c++){
     let d=r.map(a=>minus(a[j][c],a[i][c])),h=w.map(a=>minus(a[j][c],a[i][c]));
     dh=dh.map((x,k)=>plus(x,conv(d,h,n)[k]));
     let f=conv(z3,d,n)[n];
     acc[i][c]=plus(acc[i][c],scale(f,scalar(m[j])));acc[j][c]=minus(acc[j][c],scale(f,scalar(m[i])));
    }
    du.push(scale(conv(z3,dh,n)[n],scalar(-1,n+1)));
   }
   r.push(w[n].map(a=>a.map(x=>scale(x,scalar(1,n+1)))));
   w.push(acc.map(a=>a.map(x=>scale(x,scalar(1,n+1)))));
   u.push(du);
  }
  let d=r.map(a=>a[1].map((x,c)=>minus(x,a[0][c]))),q=Array.from({length:9},zero);
  for(let c=0;c<3;c++){let a=d.map(x=>x[c]);q=q.map((x,k)=>plus(x,conv(a,a,8)[k]))}
  function jets(a){let f=1;return a.map((x,n)=>{if(n)f*=n;return scale(x,scalar(f)).slice(1)})}
  return {coordinateMatrix:jets(d.map(x=>x[0])),squaredMatrix:jets(q)};
 }
 const p=[[0,0,0],[3,0,0],[0,4,0]],v=[[0,0,0],[-2,1,-1],[-1,-1,1]];
 const fixtures=[["triangle",[1,2,3],p,v,[3,4,5]],["equalMassTriangle",[1,1,1],p,v,[3,4,5]],["secondTriangle",[1,2,3],[[0,0,0],[5,0,0],[0,12,0]],[[0,0,0],[1,2,3],[-2,1,1]],[5,12,13]]];
 let results=[];
 for(const [name,m,p,v,dist] of fixtures){
  let matrices=compute(m,p,v,dist);
  for(const key of Object.keys(prior)){
   let P=BigInt(key),mod=x=>(x%P+P)%P,pow=(a,n)=>{let r=1n;for(;n;n>>=1n,a=mod(a*a))if(n&1n)r=mod(r*a);return r};
   const residue=([a,b])=>{if(!mod(b))throw Error("bad denominator");return Number(mod(a*pow(mod(b),P-2n)))};
   for(const [kind,mat] of Object.entries(matrices)){
    let actual=mat.map(row=>row.map(residue)),expected=prior[key][name][kind];
    if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("matrix mismatch "+name+" "+key+" "+kind);
    // independent determinant: division-free subset expansion of square selected minor
    let cert=prior[key][name][kind==="coordinateMatrix"?"coordinate":"squared"],cols=cert.pivotColumns,n=cols.length,dp=Array(1<<n).fill(0n);dp[0]=1n;
    for(let mask=1;mask<(1<<n);mask++){let row=0;for(let i=0;i<n;i++)if(mask>>i&1)row++;let count=0;for(let j=n-1;j>=0;j--)if(mask>>j&1){let term=dp[mask^(1<<j)]*BigInt(actual[row-1][cols[j]]);dp[mask]=mod(dp[mask]+(count%2?-term:term));count++}}
    let det=Number(dp[(1<<n)-1]);if(det!==cert.minorDeterminant||!det)throw Error("determinant mismatch");
    results.push({name,prime:key,kind,entries:actual.length*12,det});
   }
  }
 }
 return results;
}
import { readFileSync } from "node:fs";
console.log(JSON.stringify(verify(JSON.parse(readFileSync(new URL("../research/jet-rank.json",import.meta.url),"utf8"))),null,2));
