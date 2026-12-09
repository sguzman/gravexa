// M15 high precision coefficient and denominator diagnostics; no dependencies.
function run(digits){
 const S=10n**BigInt(digits),rat=(a,b=1)=>BigInt(a)*S/BigInt(b),mul=(a,b)=>a*b/S,div=(a,b)=>a*S/b,abs=a=>a<0n?-a:a;
 function isqrt(n){if(n<0n)throw Error("sqrt");if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
 const sqrt=a=>isqrt(a*S),dot=(a,b)=>a.reduce((s,x,i)=>s+mul(x,b[i]),0n),fmt=x=>(x<0n?"-":"")+String(abs(x)/S)+"."+String(abs(x)%S).padStart(digits,"0"),num=x=>Number(fmt(x));
 const m=[12,23,8].map(x=>rat(x,10)),g=rat(63,10); // physical t=3z, so G scaled by 9
 function coeff(p,v,N){
 let a=[p.map(r=>r.map(x=>rat(x,10))),v.map(r=>r.map(x=>rat(x*3,10)))];
 for(let n=0;n<N-1;n++){let acc=Array.from({length:3},()=>[0n,0n,0n]);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 let d=a.slice(0,n+1).map(r=>r[j].map((x,c)=>x-r[i][c])),q=d.map((_,k)=>d.slice(0,k+1).reduce((s,x,l)=>s+dot(x,d[k-l]),0n)),s=[div(S,mul(q[0],sqrt(q[0])))];
 for(let k=1;k<=n;k++){let sum=0n;for(let l=1;l<=k;l++)sum+=BigInt(-2*k-l)*mul(q[l],s[k-l]);s.push(div(sum,q[0])/BigInt(2*k))}
 for(let c=0;c<3;c++){let f=d.reduce((t,x,k)=>t+mul(x[c],s[n-k]),0n);acc[i][c]+=mul(mul(g,m[j]),f);acc[j][c]-=mul(mul(g,m[i]),f)}}
 a.push(acc.map(r=>r.map(x=>x/BigInt((n+1)*(n+2)))))}
 return Array.from({length:9},(_,i)=>a.map(r=>r.flat()[i]))
 }
 function fit(c,lo,hi,alpha){ // double precision regression of scaled high-precision series, each row normalized
 let b=[1];for(let n=1;n<=hi;n++)b.push(b[n-1]*(n-1-alpha)/n);
 let y=c.slice(0,hi+1).map((x,n)=>num(x)/b[n]),xx=0,xy=0,yy=0,xz=0,yz=0,rows=[];
 for(let n=lo;n<=hi;n++){let d=Math.hypot(y[n],y[n-1],y[n-2]),x=y[n-1]/d,v=y[n-2]/d,z=y[n]/d;xx+=x*x;xy+=x*v;yy+=v*v;xz+=x*z;yz+=v*z;rows.push([x,v,z])}
 let det=xx*yy-xy*xy,A=(xz*yy-yz*xy)/det,B=(yz*xx-xz*xy)/det,R=3/Math.sqrt(-B),theta=Math.acos(A/(2*Math.sqrt(-B)));
 return {R,theta,re:R*Math.cos(theta),im:R*Math.sin(theta),rms:Math.sqrt(rows.reduce((s,[x,v,z])=>s+(z-A*x-B*v)**2,0)/rows.length)}
 }
 function pade(c,k){let a=Array.from({length:k},(_,i)=>Array.from({length:k+1},(_,j)=>j===k?-c[k+i+1]:c[k+i-j]));
 for(let i=0;i<k;i++){let p=i;for(let j=i+1;j<k;j++)if(abs(a[j][i])>abs(a[p][i]))p=j;[a[i],a[p]]=[a[p],a[i]];let d=a[i][i];if(!d)throw Error("singular");for(let j=i;j<=k;j++)a[i][j]=div(a[i][j],d);for(let l=0;l<k;l++)if(l!==i){let d=a[l][i];for(let j=i;j<=k;j++)a[l][j]-=mul(d,a[i][j])}}
 let q=[S,...a.map(r=>r[k])],p=Array.from({length:k+1},(_,i)=>q.slice(0,i+1).reduce((s,x,j)=>s+mul(x,c[i-j]),0n));return {p,q}
 }
 const ev=(p,x)=>p.reduceRight((s,y)=>mul(s,x)+y,0n);
 function bisect(poly,lo,hi){let f=ev(poly,lo),g=ev(poly,hi);if(!f)return lo;if(!g)return hi;if((f>0n)===(g>0n))return null;for(let i=0;i<digits*4;i++){let mid=(lo+hi)/2n;if(mid===lo||mid===hi)return mid;let v=ev(poly,mid);if(!v)return mid;if((v>0n)===(f>0n)){lo=mid;f=v}else hi=mid}return (lo+hi)/2n}
 const p=[[10,20,-10],[-20,4,7],[3,-11,20]],v=[[3,-2,1],[-1,4,-3],[2,1,5]],c=coeff(p,v,240);
 let fits=[];for(let n of [80,120,160,200,240])fits.push({n,x:fit(c[0],n-19,n,2/3),y:fit(c[1],n-19,n,2/3)});
 let fixtures=[["baseline",c,[[4,7,2335,2336],[8,1,3116,3117],[12,6,2691,2692]]],["A",coeff(p,[[1,5,-2],[-4,2,1],[3,-3,2]],24),[[10,0,4731,4732],[10,2,5066,5067],[10,4,366,367]]],["B",coeff([[20,10,0],[-20,-10,5],[1,20,30]],v,24),[[8,4,1513,1514],[12,3,3419,3420]]]];
 let poles=[];for(let [name,cs,brackets] of fixtures)for(let [k,j,l,h] of brackets){let {p,q}=pade(cs[j],k),z=bisect(q,rat(l,3000),rat(h,3000));if(z===null){poles.push({name,k,j,bracket:[l,h],found:false});continue}
 let qp=q.slice(1).map((x,i)=>x*BigInt(i+1)),pv=ev(p,z),qv=ev(q,z),res=div(pv,ev(qp,z))*3n; // physical-time residue
 poles.push({name,k,j,root:fmt(z*3n),numerator:fmt(pv),denominator:fmt(qv),physicalResidue:fmt(res)});
 }
 return {digits,fits,poles,coefficient240:c.map(r=>fmt(r[240]))};
}
const results=[run(50),run(80)];
console.log(JSON.stringify(results,null,2));
