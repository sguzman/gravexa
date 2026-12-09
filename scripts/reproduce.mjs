// Run with Node >= 22. No npm or packages.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
const root = fileURLToPath(new URL("../", import.meta.url));
const pairs = [
 ["ansatz-rank","ansatz-rank"],["nonlinear-rank","nonlinear-rank"],
 ["jet-rank","jet-rank"],["verify-jet-rank","jet-rank-independent"],
 ["operator-words","operator-words"],["force-gradient","force-gradient"],
 ["high-precision","high-precision"],["collapse-precision","collapse-precision"],
 ["exact-families","exact-families"],["precision-diagnostics","precision-diagnostics"],
 ["resummation","resummation-sweep"]
];
// Only the two binary64-only experiments use numerical tolerances.
// Exact modular and BigInt datasets retain strict equality.
function compare(a,b,path="",diffs=[]) {
 if (typeof a==="number" && typeof b==="number") {
  // minQ is a sampled minimum of an ill-conditioned Padé denominator.
  // Observed hosted discrepancies: 2.48e-10 and 1.77e-9.
  const limit=Number.isInteger(b) ? 0 : path.endsWith('/minQ') ? 3e-9 : 5e-13+2e-8*Math.abs(b);
  if (!Number.isFinite(a)||Math.abs(a-b)>limit) diffs.push({path,actual:a,expected:b,limit});
 } else if (a && b && typeof a==="object" && typeof b==="object") {
  if (Array.isArray(a)!==Array.isArray(b)||Object.keys(a).join("|")!==Object.keys(b).join("|")) diffs.push({path,reason:"shape mismatch"});
  else for(const k of Object.keys(b)) compare(a[k],b[k],path+"/"+k,diffs);
 } else if (!isDeepStrictEqual(a,b)) diffs.push({path,actual:a,expected:b});
 return diffs;
}
let failed = 0;
for (const [script, data] of pairs) {
 try {
  const actual = JSON.parse(execFileSync(process.execPath, [`scripts/${script}.mjs`], {cwd:root, encoding:"utf8"}));
  const expected = JSON.parse(readFileSync(`${root}research/${data}.json`, "utf8"));
  if (!isDeepStrictEqual(actual, expected)) {
   if (!["force-gradient","resummation"].includes(script)) throw Error("exact dataset mismatch");
   const diffs=compare(actual,expected);
   if(diffs.length) throw Error("numeric mismatches: "+JSON.stringify(diffs.slice(0,12)));
   console.log("  binary64 tolerance comparison (not exact)");
  }
  console.log("PASS", script);
 } catch (e) { failed++; console.error("FAIL", script, e.message); }
}
console.log(`${pairs.length-failed}/${pairs.length} reproduced`);
if (failed) process.exitCode=1;
