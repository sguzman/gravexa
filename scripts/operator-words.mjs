// Exact operator-word experiment for a collinear collision-free branch.
function run(P) {
 const mod=x=>((x%P)+P)%P, mul=(x,y)=>mod(x*y);
 function pow(x,n){let r=1;for(;n;n=Math.floor(n/2),x=mul(x,x))if(n%2)r=mul(r,x);return r}
 const inv=x=>pow(mod(x),P-2);
 // variables [x,y,c,d,u,v,w], distances positive x,y,y-x.
 const term=(coef,e)=>[coef,e];
 const mono=(k)=>Array.from({length:7},(_,j)=>+(j===k));
 const exp=(...pairs)=>{let a=Array(7).fill(0);for(const [i,k] of pairs)a[i]=k;return a};
 const D=[[term(1,mono(2))],[term(1,mono(3))],[],[],[term(-1,exp([2,1],[4,2]))],[term(-1,exp([3,1],[5,2]))],[term(1,exp([2,1],[6,2])),term(-1,exp([3,1],[6,2]))]];
 const K=[[],[],[term(-3,exp([4,2])),term(3,exp([6,2])),term(-3,exp([5,2]))],[term(-4,exp([5,2])),term(-2,exp([6,2])),term(-2,exp([4,2]))],[],[],[]];
 const singleton=i=>new Map([[mono(i).join(","),1]]);
 function apply(op,p){let out=new Map();for(const [key,c] of p){let e=key.split(",").map(Number);for(let i=0;i<7;i++)if(e[i])for(const [factor,f] of op[i]){let b=e.map((x,j)=>x+f[j]-(i===j?1:0)).join(","),z=mod((out.get(b)||0)+mul(mul(c,e[i]),factor));if(z)out.set(b,z);else out.delete(b)}}return out}
 function evaluate(p,state){let v=0;for(const [key,c] of p){let z=key.split(",").map(Number).reduce((s,e,i)=>mul(s,pow(state[i],e)),c);v=mod(v+z)}return v}
 const state=[2,5,1,-1,inv(2),inv(5),inv(3)].map(mod);
 const N=10;
 // Independently evolve direct relative equations by reciprocal-series convolution.
 let x=[2,1],y=[5,mod(-1)];
 function recipSquared(a,n){let z=[inv(a[0])];for(let k=1;k<=n;k++)z.push(mul(mod(-a.slice(1,k+1).reduce((s,t,l)=>mod(s+mul(t,z[k-l-1])),0)),z[0]));return z.reduce((s,t,k)=>mod(s+mul(t,z[n-k])),0)}
 for(let n=0;n<N-1;n++){let u=recipSquared(x,n),v=recipSquared(y,n),w=recipSquared(y.map((z,i)=>mod(z-x[i])),n),den=inv((n+1)*(n+2));x.push(mul(mod(-3*u+3*w-3*v),den));y.push(mul(mod(-4*v-2*w-2*u),den))}
 let rows=[];
 for(let coord=0;coord<2;coord++){
  let words=[{p:singleton(coord),h:0,word:""}],fact=1;
  for(let n=1;n<=N;n++){
   let next=[];
   for(const item of words)for(const [name,op,dh] of [["D",D,1],["K",K,-1]]){if(item.h+dh<0)continue;let p=apply(op,item.p);if(p.size)next.push({p,h:item.h+dh,word:item.word+name})}
   words=next;fact=mul(fact,n);
   let total=words.reduce((s,item)=>mod(s+evaluate(item.p,state)),0),expected=mul((coord?y:x)[n],fact);
   if(total!==expected)throw Error("word mismatch");
   rows.push({coord,n,nonzeroWords:words.length,derivative:total,expected});
  }
 }
 return rows;
}
const results=Object.fromEntries([1000003,1000033].map(p=>[p,run(p)]));
console.log(JSON.stringify(results,null,2));
