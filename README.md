# Break In Before the Burglars

![make.fun competition](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)
![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/Skyzo07/explain-job-grandma/rank.svg)
![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/Skyzo07/explain-job-grandma/reward.svg)

Entry for the make.fun competition
[Explain Your Job to Grandma in One Line](https://make.fun/c/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9):
one sentence of at most 25 words explaining a modern job so a grandmother
both understands it and laughs.

The job is a penetration tester — an ethical hacker hired to attack a
company's own systems before criminals do. The line (17 words):

> Companies pay me to break into their computers first, before the real burglars find the open window.

`main.ts` writes that single line to `/output/entry.txt`. Before writing,
it self-checks the hard rules — exactly one sentence, at most 25 words,
1–200 characters, no embedded newline — and fails loudly if an edit ever
breaks one, so a bad tweak can never silently produce an invalid entry.
