// Exact first-order dual-number Taylor jets and modular Jacobian ranks.
// Reproduce: node scripts/jet-rank.mjs
function run(P,m,p,v,dist){
 const mod=x=>((x%P)+P)%P, mul=(a,b)=>mod(a*b);
 function pow(x,n){let r=1;for(;n;n=Math.floor(n/2),x=mul(x,x))if(n%2)r=mul(r,x);return r}
 const inv=x=>{if(!mod(x))throw Error("zero divisor");return pow(mod(x),P-2)};
 for(let d=2;d*d<=P;d++)if(P%d===0)throw Error("not prime");
 const C=x=>[mod(x),...Array(12).fill(0)];
 const add=(a,b)=>a.map((x,i)=>mod(x+b[i]));
 const scale=(a,k)=>a.map(x=>mul(x,mod(k)));
 const sub=(a,b)=>add(a,scale(b,-1));
 const prod=(a,b)=>a.map((x,i)=>i?mod(mul(x,b[0])+mul(a[0],b[i])):mul(x,b[0]));
 const reciprocal=a=>{let k=inv(a[0]);return a.map((x,i)=>i?mul(mod(-x),mul(k,k)):k)};
 const sum=a=>a.reduce(add,C(0));
 const dot=(a,b)=>sum(a.map((x,i)=>prod(x,b[i])));
 const variable=(x,i)=>{let a=C(x);a[i+1]=1;return a};
 // r1=0 and v1=0 initially, other bodies specify independent relative data.
 // Body recurrence subsequently evolves all three bodies, including r1.
 let a=[p.map((r,i)=>r.map((x,c)=>i?variable(x,(i-1)*3+c):C(x))),
        v.map((r,i)=>r.map((x,c)=>i?variable(x,6+(i-1)*3+c):C(x)))];
 const edges=[[0,1],[0,2],[1,2]],N=11;
 for(let n=0;n<N-1;n++){
  let acc=Array.from({length:3},()=>Array.from({length:3},()=>C(0)));
  for(let e=0;e<3;e++){
   let [i,j]=edges[e],d=a.slice(0,n+1).map(r=>r[j].map((x,c)=>sub(x,r[i][c])));
   let q=d.map((_,k)=>sum(d.slice(0,k+1).map((x,l)=>dot(x,d[k-l]))));
   if(q[0][0]!==mod(dist[e]**2))throw Error("distance mismatch");
   const s0=inv(dist[e]**3), deriv=mul(mul(mod(-3),inv(2)),mul(s0,inv(q[0][0])));
   let s=[q[0].map((x,k)=>k?mul(deriv,x):s0)];
   for(let k=1;k<=n;k++){
    let top=sum(Array.from({length:k},(_,l)=>scale(prod(q[l+1],s[k-l-1]),-2*k-l-1)));
    s.push(scale(prod(top,reciprocal(q[0])),inv(2*k)));
   }
   for(let c=0;c<3;c++){
    let f=sum(d.map((x,k)=>prod(x[c],s[n-k])));
    acc[i][c]=add(acc[i][c],scale(f,m[j]));acc[j][c]=sub(acc[j][c],scale(f,m[i]));
   }
  }
  a.push(acc.map(r=>r.map(x=>scale(x,inv((n+1)*(n+2))))));
 }
 let d=a.map(r=>r[1].map((x,c)=>sub(x,r[0][c])));
 let q=d.map((_,n)=>sum(d.slice(0,n+1).map((x,k)=>dot(x,d[n-k]))));
 function jets(c){let fact=1;return c.map((x,n)=>{if(n)fact=mul(fact,n);return scale(x,fact).slice(1)})}
 function certificate(rows){
  let a=rows.map(r=>r.slice()),r=0,det=1,pivots=[];
  for(let j=0;j<12&&r<a.length;j++){
   let i=r;while(i<a.length&&!a[i][j])i++;
   if(i===a.length)continue;
   if(i!==r){[a[i],a[r]]=[a[r],a[i]];det=mod(-det)}
   let pivot=a[r][j];det=mul(det,pivot);pivots.push(j);
   let z=inv(pivot);for(let k=j;k<12;k++)a[r][k]=mul(a[r][k],z);
   for(let l=r+1;l<a.length;l++){let x=a[l][j];if(x)for(let k=j;k<12;k++)a[l][k]=mod(a[l][k]-mul(x,a[r][k]))}
   r++;
  }
  return {rank:r,rows:rows.length,pivotColumns:pivots,minorDeterminant:r===rows.length?det:null};
 }
 let x=jets(d.map(r=>r[0])),sq=jets(q);
 return {coordinate:certificate(x.slice(0,11)),coordinateNext:certificate(x),squared:certificate(sq.slice(0,9)),squaredNext:certificate(sq.slice(0,10)),coordinateMatrix:x.slice(0,11),squaredMatrix:sq.slice(0,9)};
}
const p=[[0,0,0],[3,0,0],[0,4,0]],v=[[0,0,0],[-2,1,-1],[-1,-1,1]],dist=[3,4,5];
const fixtures=[{name:"triangle",m:[1,2,3],p,v,dist},{name:"equalMassTriangle",m:[1,1,1],p,v,dist},{name:"secondTriangle",m:[1,2,3],p:[[0,0,0],[5,0,0],[0,12,0]],v:[[0,0,0],[1,2,3],[-2,1,1]],dist:[5,12,13]}];
const results=Object.fromEntries([1000003,1000033].map(P=>[P,Object.fromEntries(fixtures.map(f=>[f.name,run(P,f.m,f.p,f.v,f.dist)]))]));
console.log(JSON.stringify(results,null,2));
