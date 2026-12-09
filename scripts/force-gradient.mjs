// M14: force-gradient splitting and velocity-graded word counts.
// Reproduce with node scripts/force-gradient.mjs.
const g=.7,m=[1.2,2.3,.8],p=[1,2,-1,-2,.4,.7,.3,-1.1,2],v=[.3,-.2,.1,-.1,.4,-.3,.2,.1,.5];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function acc(r,b=null){
 let out=Array(9).fill(0);
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  let d=[0,1,2].map(c=>r[3*j+c]-r[3*i+c]),q=dot(d,d),s=g*q**(-1.5),f=d;
  if(b){let h=[0,1,2].map(c=>b[3*j+c]-b[3*i+c]),k=3*dot(d,h)/q;f=h.map((x,c)=>x-k*d[c]);}
  for(let c=0;c<3;c++){out[3*i+c]+=m[j]*s*f[c];out[3*j+c]-=m[i]*s*f[c]}
 }
 return out;
}
const axpy=(a,b,h)=>a.map((x,i)=>x+h*b[i]);
function rk(t,h){
 let x=[...p,...v],N=Math.ceil(t/h);h=t/N;
 const field=x=>[...x.slice(9),...acc(x.slice(0,9))];
 for(let i=0;i<N;i++){let a=field(x),b=field(axpy(x,a,h/2)),c=field(axpy(x,b,h/2)),d=field(axpy(x,c,h));x=x.map((y,j)=>y+h*(a[j]+2*b[j]+2*c[j]+d[j])/6)}
 return x;
}
function integrate(t,h,method){
 let r=p.slice(),w=v.slice(),N=Math.ceil(t/h);h=t/N;
 const drift=dt=>{r=axpy(r,w,dt)};
 const kick=dt=>{w=axpy(w,acc(r),dt)};
 function verlet(dt){kick(dt/2);drift(dt);kick(dt/2)}
 for(let i=0;i<N;i++){
  if(method==="verlet")verlet(h);
  else if(method==="yoshida"){let a=1/(2-Math.cbrt(2)),b=1-2*a;verlet(a*h);verlet(b*h);verlet(a*h)}
  else {kick(h/6);drift(h/2);let a=acc(r),ja=acc(r,a);w=axpy(w,axpy(a,ja,h*h/24),2*h/3);drift(h/2);kick(h/6)}
 }
 return [...r,...w];
}
function energy(x){let e=0;for(let i=0;i<3;i++){e+=m[i]*dot(x.slice(9+3*i,12+3*i),x.slice(9+3*i,12+3*i))/2;for(let j=i+1;j<3;j++){let d=[0,1,2].map(c=>x[3*j+c]-x[3*i+c]);e-=g*m[i]*m[j]/Math.sqrt(dot(d,d))}}return e}
const err=(x,y)=>Math.max(...x.map((z,i)=>Math.abs(z-y[i])));
const t=6,ref=rk(t,.0005),refinement=err(ref,rk(t,.001)),E=energy([...p,...v]);
let results={t,refinement,rows:[]};
for(let method of ["verlet","yoshida","force-gradient"]){let prev=null;for(let h of [.5,.25,.125,.0625,.03125]){let x=integrate(t,h,method),error=err(x,ref);results.rows.push({method,h,error,order:prev===null?null:Math.log2(prev/error),energyError:Math.abs(energy(x)-E)});prev=error}}
let a=acc(p),j=acc(p,a),fd=acc(axpy(p,a,1e-5)).map((x,i)=>(x-acc(axpy(p,a,-1e-5))[i])/2e-5);
results.gradientCheck=err(j,fd);
console.log(JSON.stringify(results,null,2));
