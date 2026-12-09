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
let failed = 0;
for (const [script, data] of pairs) {
 try {
  const actual = JSON.parse(execFileSync(process.execPath, [`scripts/${script}.mjs`], {cwd:root, encoding:"utf8"}));
  const expected = JSON.parse(readFileSync(`${root}research/${data}.json`, "utf8"));
  if (!isDeepStrictEqual(actual, expected)) throw Error("dataset mismatch");
  console.log("PASS", script);
 } catch (e) { failed++; console.error("FAIL", script, e.message); }
}
console.log(`${pairs.length-failed}/${pairs.length} reproduced`);
if (failed) process.exitCode=1;
