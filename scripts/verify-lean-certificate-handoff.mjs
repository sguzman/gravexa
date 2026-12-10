// Verify the exact data handoff from the independent jet recurrence to Lean.
// This checks literal matrix provenance relative to JSON, not an analytic derivative theorem.
import { readFileSync } from "node:fs";
const source=readFileSync(new URL("../Gravexa/JetCertificates.lean",import.meta.url),"utf8");
const data=JSON.parse(readFileSync(new URL("../research/jet-rank.json",import.meta.url),"utf8"));
function literal(name,n,p){
 const re=new RegExp("def "+name+" : Matrix \\(Fin "+n+"\\) \\(Fin "+n+"\\) \\(ZMod "+p+"\\) :=\\s*!!\\[([\\s\\d,;]+)\\]");
 const match=source.match(re);if(!match)throw Error("missing "+name);
 const a=match[1].split(";").map(r=>r.trim().split(/,\s*/).map(BigInt));
 if(a.length!==n||a.some(r=>r.length!==n))throw Error("shape "+name);
 return a;
}
let certificates=0,entries=0;
for(const [p,fixtures] of Object.entries(data))for(const [fixture,record] of Object.entries(fixtures))for(const kind of ["coordinate","squared"]){
 const n=record[kind].rows,name="minor_"+p+"_"+fixture+"_"+kind,P=BigInt(p);
 const a=literal(name,n,p),b=literal(name+"_inverse",n,p);
 const cols=record[kind].pivotColumns,mat=record[kind+"Matrix"];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  if(a[i][j]!==BigInt(mat[i][cols[j]]))throw Error("source mismatch "+name+" "+i+","+j);
  let sum=0n;for(let k=0;k<n;k++)sum+=a[i][k]*b[k][j];
  if(sum%P!==BigInt(i===j))throw Error("inverse mismatch "+name+" "+i+","+j);
  entries++;
 }
 certificates++;
}
if(certificates!==12||entries!==1212)throw Error("coverage mismatch");
console.log(JSON.stringify({certificates,entries,exact:true},null,2));
