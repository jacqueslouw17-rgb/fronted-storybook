/* The shared patterns (src/components/patterns) are one implementation in two repos: this checks the prototype's copy
   is byte-identical. Usage: npm run patterns:check [-- /path/to/fronted-design-system]. Exit 1 when they differ. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/components/patterns");
const there = path.join(process.argv[2] || path.resolve(here, "../../../../fronted-design-system"), "src/components/patterns");
const code = (d) => (fs.existsSync(d) ? fs.readdirSync(d) : []).filter((n) => /\.tsx?$/.test(n));
const names = [...new Set([...code(here), ...code(there)])].sort();
const bad = names.filter((n) => !fs.existsSync(path.join(here, n)) || !fs.existsSync(path.join(there, n)) || !fs.readFileSync(path.join(here, n)).equals(fs.readFileSync(path.join(there, n))));
for (const n of names) console.log(bad.includes(n) ? "  DIFFERS" : "  same   ", n);
console.log(bad.length ? `${bad.length} of ${names.length} differ: copy from fronted-storybook/src/components/patterns` : `${names.length} patterns in sync with ${there}`);
process.exit(bad.length ? 1 : 0);
