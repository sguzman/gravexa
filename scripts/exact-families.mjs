// Deterministic high-precision fixed-point midpoint extrapolation. No external packages.
function benchmark(digits){
 const S=10n**BigInt(digits),rat=(n,d=1)=>BigInt(n)*S/BigInt(d),mul=(a,b)=>a*b/S,div=(a,b)=>a*S/b,abs=a=>a<0n?-a:a;
 function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n===0n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
 const sqrt=a=>isqrt(a*S),dot=(a,b)=>a.reduce((s,x,i)=>s+mul(x,b[i]),0n);
 const fmt=x=>{let a=abs(x);return (x<0n?"-":"")+String(a/S)+"."+String(a%S).padStart(digits,"0")};
 const norm=a=>a.reduce((s,x)=>abs(x)>s?abs(x):s,0n),err=(a,b)=>norm(a.map((x,i)=>x-b[i]));
 function field(x,m,g){let out=[...x.slice(9),...Array(9).fill(0n)];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let d=[0,1,2].map(c=>x[3*j+c]-x[3*i+c]),q=dot(d,d),fac=div(g,mul(q,sqrt(q)));for(let c=0;c<3;c++){let f=mul(fac,d[c]);out[9+3*i+c]+=mul(m[j],f);out[9+3*j+c]-=mul(m[i],f)}}return out}
 const ax=(a,b,h)=>a.map((x,i)=>x+mul(h,b[i]));
 function midpoint(x,H,n,F){let h=H/BigInt(n),a=x,b=ax(x,F(x),h);for(let j=1;j<n;j++){let c=ax(a,F(b),2n*h);a=b;b=c}let f=F(b);return a.map((z,i)=>(z+b[i]+mul(h,f[i]))/2n)}
 function advance(x,H,order,F){let table=[];for(let k=0;k<order;k++){let n=2*(k+1),row=[midpoint(x,H,n,F)];for(let j=1;j<=k;j++){let den=n*n-(2*(k-j+1))**2,num=(2*(k-j+1))**2;let old=table[k-1][j-1],cur=row[j-1];row.push(cur.map((z,i)=>z+(z-old[i])*BigInt(num)/BigInt(den)))}table.push(row)}return table[order-1][order-1]}
 function integrate(x,t,steps,order,F){let H=t/BigInt(steps);for(let i=0;i<steps;i++)x=advance(x,H,order,F);return x}
 function invariants(x,m,g){let E=0n,L=[0n,0n,0n],P=[0n,0n,0n];for(let i=0;i<3;i++){let r=x.slice(3*i,3*i+3),v=x.slice(9+3*i,12+3*i);E+=mul(m[i],dot(v,v))/2n;for(let c=0;c<3;c++){P[c]+=mul(m[i],v[c]);L[c]+=mul(m[i],mul(r[(c+1)%3],v[(c+2)%3])-mul(r[(c+2)%3],v[(c+1)%3]))}for(let j=i+1;j<3;j++){let d=r.map((z,c)=>x[3*j+c]-z);E-=div(mul(g,mul(m[i],m[j])),sqrt(dot(d,d)))}}return [E,...L,...P]}

 // E=1 target in eccentric anomaly, e=2/5, normalized Kepler parameter 1.
 let sn=S,cs=S,term=S;for(let n=1;n<digits*2;n++){term=-term/BigInt((2*n-1)*(2*n));cs+=term;if(!term)break}
 term=S;for(let n=1;n<digits*2;n++){term=-term/BigInt((2*n)*(2*n+1));sn+=term;if(!term)break}
 const e=rat(2,5),beta=sqrt(S-mul(e,e)),t=S-mul(e,sn),rho=S-mul(e,cs),root3=sqrt(rat(3));
 const transform=(p,A,B)=>p.map((x,i)=>i%3===0?mul(A,x)-mul(B,p[i+1]):i%3===1?mul(B,p[i-1])+mul(A,x):0n);
 let rows=[];
 for(const [name,m,g,p] of [["Euler-equal",[S,S,S],rat(4,5),[-S,0n,0n,0n,0n,0n,S,0n,0n]],["Lagrange-unequal",[S,2n*S,3n*S],root3/2n,[S,0n,0n,-S/2n,root3/2n,0n,-S/2n,-root3/2n,0n]]]){
  let cm=[0,1,2].map(c=>p.reduce((a,x,i)=>i%3===c?a+mul(x,m[Math.floor(i/3)]):a,0n));cm=cm.map(x=>div(x,m.reduce((a,b)=>a+b)));
  let q=p.map((x,i)=>x-cm[i%3]),initial=[...transform(q,S-e,0n),...transform(q,0n,div(beta,S-e))],exact=[...transform(q,cs-e,mul(beta,sn)),...transform(q,div(-sn,rho),div(mul(beta,cs),rho))];
  let F=x=>field(x,m,g);for(let steps of [8,16,32]){let y=integrate(initial,t,steps,10,F);rows.push({name,steps,error:fmt(err(y,exact)),invariant:fmt(err(invariants(y,m,g),invariants(initial,m,g)))})}
 }
 let m=[S,S,S],g=S,p=[-97000436,24308753,0,97000436,-24308753,0,0,0,0].map(x=>rat(x,100000000)),v=[-93240737,-86473146,0,-93240737,-86473146,0,186481474,172946292,0].map(x=>rat(x,200000000)),initial=[...p,...v],T=rat(632591398,100000000),F=x=>field(x,m,g),last=null,figure=[];
 for(let steps of [48,96,192]){let y=integrate(initial,T,steps,10,F);figure.push({steps,closure:fmt(err(y,initial)),refinement:last?fmt(err(y,last)):null,invariant:fmt(err(invariants(y,m,g),invariants(initial,m,g)))});last=y}
 // Sample one-third-period cyclic permutations, both possible orientations.
 let third=integrate(initial,T/3n,96,10,F),perm=(a,shift)=>[...Array.from({length:9},(_,i)=>a[(i+3*shift)%9]),...Array.from({length:9},(_,i)=>a[9+(i+3*shift)%9])];
 return {digits,ellipticTime:fmt(t),rows,figure,thirdClosure:[1,2].map(k=>fmt(err(third,perm(initial,k))))};
}
const results=[benchmark(70)];
console.log(JSON.stringify(results,null,2));
