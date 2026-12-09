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
 // equilateral rotating exact orbit: choose masses=1, radius 1, G=sqrt(3) so omega=1.
 const root3=sqrt(rat(3)),half=rat(1,2),sh=root3/2n,one=S;
 const cp=[one,0n,0n,-half,sh,0n,-half,-sh,0n],cv=[0n,one,0n,-sh,-half,0n,sh,-half,0n];
 // exact sine/cos at t=1 from convergent factorial series.
 let sn=one,cs=one,term=one;for(let n=1;n<digits*2;n++){term=-term/BigInt((2*n-1)*(2*n));cs+=term;if(!term)break}
 term=one;for(let n=1;n<digits*2;n++){term=-term/BigInt((2*n)*(2*n+1));sn+=term;if(!term)break}
 let exact=[];for(const a of [cp,cv])for(let i=0;i<3;i++){let x=a[3*i],y=a[3*i+1];exact.push(mul(cs,x)-mul(sn,y),mul(sn,x)+mul(cs,y),0n)}
 let m=[one,one,one],F=x=>field(x,m,root3),circle=[];
 for(let steps of [4,8,16]){let y=integrate([...cp,...cv],S,steps,10,F);circle.push({steps,error:fmt(err(y,exact))})}
 // asymmetric data are exact decimal rationals.
 m=[rat(12,10),rat(23,10),rat(8,10)];let g=rat(7,10),p=[10,20,-10,-20,4,7,3,-11,20].map(n=>rat(n,10)),v=[3,-2,1,-1,4,-3,2,1,5].map(n=>rat(n,10)),x=[...p,...v];F=x=>field(x,m,g);
 let old=null,rows=[],y;for(let steps of [24,48,96]){y=integrate(x,rat(6),steps,10,F);rows.push({steps,refinement:old?fmt(err(y,old)):null,invariantError:fmt(err(invariants(y,m,g),invariants(x,m,g)))});old=y}
 // Unit-rate collapse with G=2*sqrt(3)/9; a(t)=-(2/9)a^-2, initial slope -2/3.
 function cbrt(a){let n=a*S*S;if(!n)return 0n;let z=1n<<BigInt(Math.ceil(n.toString(2).length/3));for(;;){let y=(2n*z+n/(z*z))/3n;if(y>=z)return z;z=y}}
 let cm=[S,S,S],cg=2n*root3/9n,cvel=cp.map(x=>-2n*x/3n),CF=x=>field(x,cm,cg),collapse=[];
 for(const [tn,td] of [[1,2],[9,10],[99,100]]){
 let t=rat(tn,td),scale=cbrt(S-t),exact=[...cp.map(x=>mul(x,mul(scale,scale))),...cp.map(x=>div(-2n*x/3n,scale))];
 for(const steps of [24,48,96]){let y=integrate([...cp,...cvel],t,steps,10,CF);collapse.push({time:tn/td,steps,error:fmt(err(y,exact))})}
 }
 return {digits,collapse};
}
const results=[benchmark(70)];

console.log(JSON.stringify(results,null,2));
