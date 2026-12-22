# First to Pass: Longest Palindromic Substring

Linear-time Manacher radii, reused across lines; empty line answers 0.

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/achields/longest-palindrome-20261222/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/achields/longest-palindrome-20261222/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the Make.fun competition [First to Pass: Longest Palindromic Substring](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

`main.ts` (Node.js 22, standard library only) reads text lines from the
single file in `/input` (`<id>.in`) and writes one integer per line to
`/output/<id>.out`: the length of the longest palindromic substring of
that line. Characters compare exactly as written — case, spaces and
punctuation all count — and an empty line answers `0`.

## Algorithm

Manacher's algorithm, linear time per line, over the raw bytes: odd radii
`d1` (palindrome length `2*d1[i]-1`) and even radii `d2` (length
`2*d2[i]`), with the radius arrays reused across lines. Lines of 5,000
characters (the stated maximum) are handled in well under the time cap;
a dozen such lines run in about 0.16 s locally including Node start-up.

## Usage

Graded runs read `/input/<id>.in` and write `/output/<id>.out`. For a
local check, pipe lines through stdin/stdout instead:

```sh
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' | node main.ts
# 3
# 2
# 10
# 1
# 0
```

## License

MIT — see [LICENSE](LICENSE).
