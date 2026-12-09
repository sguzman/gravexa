// Exact finite-field rank certificates. Run: node scripts/ansatz-rank.mjs
const N=90;
function run(P){
 const mod=x=>((x%P)+P)%P, mul=(a,b)=>mod(a*b);
 function pow(x,n){let r=1;for(;n;n=Math.floor(n/2),x=mul(x,x))if(n%2)r=mul(r,x);return r}
 const inv=x=>{if(!mod(x))throw Error("zero divisor");return pow(mod(x),P-2)},div=(a,b)=>mul(mod(a),inv(b));
 // P checked prime by trial division; all integer arithmetic below 2^53.
 for(let d=2;d*d<=P;d++)if(P%d===0)throw Error("nonprime");
 const dot=(a,b)=>mod(a.reduce((s,x,i)=>s+mul(x,b[i]),0));
 function orbit(p,v,dist){let a=[p.map(r=>r.map(mod)),v.map(r=>r.map(mod))],m=[1,2,3],edges=[[0,1],[0,2],[1,2]];
 for(let n=0;n<N-1;n++){let acc=Array.from({length:3},()=>[0,0,0]);for(let e=0;e<3;e++){let [i,j]=edges[e],d=a.slice(0,n+1).map(r=>r[j].map((x,k)=>mod(x-r[i][k]))),q=d.map((_,k)=>mod(d.slice(0,k+1).reduce((s,x,l)=>s+dot(x,d[k-l]),0)));
 if(q[0]!==mod(dist[e]**2))throw Error("distance mismatch");
 let s=[inv(dist[e]**3)];for(let k=1;k<=n;k++){let sum=0;for(let l=1;l<=k;l++)sum=mod(sum+mul(mul(mod(-2*k-l),q[l]),s[k-l]));s.push(div(sum,mul(2*k,q[0])))}
 for(let c=0;c<3;c++){let f=mod(d.reduce((t,x,k)=>t+mul(x[c],s[n-k]),0));acc[i][c]=mod(acc[i][c]+m[j]*f);acc[j][c]=mod(acc[j][c]-m[i]*f)}}
 a.push(acc.map(r=>r.map(x=>div(x,(n+1)*(n+2)))))}
 return a.map(r=>mod(r[1][0]-r[0][0]));}
 function rank(rows){let a=rows.map(r=>r.slice()),r=0,cols=a[0].length;for(let j=0;j<cols&&r<a.length;j++){let i=r;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[r]]=[a[r],a[i]];let z=inv(a[r][j]);for(let k=j;k<cols;k++)a[r][k]=mul(a[r][k],z);for(let l=r+1;l<a.length;l++){let x=a[l][j];if(x)for(let k=j;k<cols;k++)a[l][k]=mod(a[l][k]-mul(x,a[r][k]))}r++}return {rank:r,columns:cols,rows:a.length}}
 function ode(c,R,D){let rows=[];for(let n=0;n<=N-R;n++){let row=[];for(let j=0;j<=R;j++)for(let k=0;k<=D;k++){let i=n-k,term=i<0?0:c[i+j];for(let l=1;l<=j;l++)term=mul(term,i+l);row.push(term)}rows.push(row)}return rank(rows)}
 function ratio(c,D){let rows=[];for(let n=0;n<N;n++){let row=[];for(let j=0;j<2;j++)for(let k=0;k<=D;k++)row.push(mul(pow(n,k),c[n+j]));rows.push(row)}return rank(rows)}
 function algebraic(c,Y,D){let powers=[[1,...Array(N).fill(0)]];for(let j=1;j<=Y;j++)powers.push(Array.from({length:N+1},(_,n)=>mod(c.slice(0,n+1).reduce((s,x,k)=>s+mul(x,powers[j-1][n-k]),0))));return rank(Array.from({length:N+1},(_,n)=>powers.flatMap(p=>Array.from({length:D+1},(_,k)=>n>=k?p[n-k]:0))))}
 let collapse=[1],cos=[1,0];for(let n=1;n<=N;n++){collapse.push(mul(collapse[n-1],div(3*n-5,3*n)));if(n>=2)cos.push(div(-cos[n-2],n*(n-1)))}
 function nonlinear(c,R,D){let jets=Array.from({length:R+1},(_,j)=>Array.from({length:N-R+1},(_,n)=>{let x=c[n+j];for(let l=1;l<=j;l++)x=mul(x,n+l);return x})),L=N-R;let cols=[];function multiply(a,b){return Array.from({length:L+1},(_,n)=>mod(a.slice(0,n+1).reduce((s,x,k)=>s+mul(x,b[n-k]),0)))}function visit(a,start,remaining){cols.push(a);if(remaining)for(let j=start;j<=R;j++)visit(multiply(a,jets[j]),j,remaining-1)}visit([1,...Array(L).fill(0)],0,D);return rank(Array.from({length:L+1},(_,n)=>cols.map(c=>c[n])))}
 let fixtures={collapse,cos,triangle:orbit([[0,0,0],[3,0,0],[0,4,0]],[[1,0,1],[-1,1,0],[0,-1,2]],[3,4,5]),collinear:orbit([[0,0,0],[2,0,0],[5,0,0]],[[0,1,2],[1,-1,0],[-1,2,1]],[2,5,3])};
 return Object.fromEntries(Object.entries(fixtures).map(([k,c])=>[k,{ratio:ratio(c,6),ode:ode(c,4,6),algebraic:algebraic(c,4,5),nonlinear2:nonlinear(c,4,2),nonlinear3:nonlinear(c,4,3),nonlinearHigh:nonlinear(c,6,2)}]));
}
const results=Object.fromEntries([1000003,1000033].map(p=>[p,run(p)]));

console.log(JSON.stringify(results,null,2));
