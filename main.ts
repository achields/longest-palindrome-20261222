// Longest Palindromic Substring Length (Node 22)
//
// Reads text lines from the single file in /input (<id>.in) and writes one
// integer per line to /output/<id>.out: the length of the longest
// palindromic substring of that line. Characters compare exactly as
// written (case, spaces and punctuation all count); an empty line answers
// 0. Input is printable ASCII, every line LF-terminated, at most 5,000
// characters a line.
//
// Algorithm: Manacher's algorithm, linear time per line, over the raw
// bytes. d1[i] = radius count of odd palindromes centred at i (length
// 2*d1[i]-1); d2[i] = radius of even palindromes centred between i-1 and
// i (length 2*d2[i]). The radius arrays are reused across lines and grow
// if a longer line ever appears.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

let d1 = new Int32Array(5000);
let d2 = new Int32Array(5000);

// Longest palindromic substring length in buf[start..start+len).
function longest(buf: Buffer, start: number, len: number): number {
  if (len === 0) return 0;
  if (len > d1.length) {
    d1 = new Int32Array(len);
    d2 = new Int32Array(len);
  }
  let best = 1;
  // Odd palindromes.
  let l = 0;
  let r = -1;
  for (let i = 0; i < len; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 && i + k < len &&
      buf[start + i - k] === buf[start + i + k]
    ) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }
  // Even palindromes.
  l = 0;
  r = -1;
  for (let i = 0; i < len; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 && i + k < len &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }
  return best;
}

function solve(buf: Buffer): string {
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) {
      out.push(String(longest(buf, start, i - start)));
      start = i + 1;
    }
  }
  // Spec: the file ends with LF, so nothing remains. If it ever did not,
  // treat the remainder as a final line rather than dropping it.
  if (start < buf.length) out.push(String(longest(buf, start, buf.length - start)));
  return out.length ? out.join("\n") + "\n" : "";
}

let inputName: string | undefined;
try {
  inputName = readdirSync("/input")[0];
} catch {
  inputName = undefined;
}
if (inputName) {
  writeFileSync(
    "/output/" + inputName.slice(0, -2) + "out",
    solve(readFileSync("/input/" + inputName)),
  );
} else {
  // Local check only: stdin -> stdout (grading always provides /input).
  process.stdout.write(solve(readFileSync(0)));
}
