# Task 07 — Syllabus registry and slugs

**Branch:** `feature/07-syllabus-registry`
**Requirements:** SRS 1.2, 5; FR-CONT-01
**Before starting:** `06-auth-google` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. Create `content/it-bank/syllabus-registry.ts`: typed metadata for all 30 chapters and 169 sub-topics (number, title, slug, high-yield flag for chapters 03, 05, 06, 07, 09), in syllabus order. Titles come from `docs/SYLLABUS.md`; slugs come from the list below, exactly.
2. Helper functions: get chapter, get sub-topic, previous and next sub-topic.
3. Create an empty `chapter-loaders.ts` with its types.
4. Replace the `check:content` stub with a script that fails on: wrong counts, duplicate or reserved slugs, a loader key not in the registry.
5. Unit test that the registry matches the headings of `docs/SYLLABUS.md`.

## Slug list

**01-computer-fundamentals**
`1-1-computer-generation-and-types`, `1-2-central-processing-unit`, `1-3-computer-memory`, `1-4-computer-hardware-component`, `1-5-computer-software`, `1-6-computer-virus`, `1-7-file-system`, `1-8-computer-bus`, `1-9-computer-keyboard-shortcut-keys`, `1-10-microsoft-excel`

**02-computer-organization-and-architecture**
`2-1-computer-architecture`, `2-2-registers-in-computer-architecture`, `2-3-pipelining`, `2-4-data-hazards`, `2-5-interrupts`

**03-c-programming**
`3-1-introduction`, `3-2-keywords`, `3-3-variable`, `3-4-data-types`, `3-5-operators`, `3-6-programming-errors`, `3-7-conditional-operator-in-c`, `3-8-parameter-passing`, `3-9-recursion`, `3-10-c-array`, `3-11-c-output-problems`, `3-12-determine-error`, `3-13-c-programming-problem-and-solve`

**04-object-oriented-programming**
`4-1-oop-features`, `4-2-pointer-and-reference`, `4-3-output-problems-cpp`, `4-4-programming-problems-cpp`, `4-5-java-programming`, `4-6-java-output-programs`, `4-7-some-java-programs`

**05-data-structure-and-algorithm**
`5-1-data-structure`, `5-2-linked-list`, `5-3-stack-and-queue`, `5-4-tree`, `5-5-shortest-path-algorithms`, `5-6-graph`, `5-7-searching-and-sorting-technique`, `5-8-expression-parsing`, `5-9-algorithms`

**06-database-management-system**
`6-1-database`, `6-2-degree-of-relationship`, `6-3-transaction-acid-property`, `6-4-file-organization`, `6-5-database-schema`, `6-6-er-model`, `6-7-key-constraints`, `6-8-sql-commands`, `6-9-sql-join`, `6-10-normalization`, `6-11-sql-logical-operators`, `6-12-states-of-transaction-and-deadlock`, `6-13-database-security`, `6-14-data-flow-diagram`, `6-15-cloud-database`, `6-16-sql-query-analysis`

**07-data-communication-and-networking**
`7-1-data-communication`, `7-2-digital-transmission`, `7-3-line-coding`, `7-4-modulation-and-demodulation`, `7-5-analog-transmission`, `7-6-bandwidth-utilization`, `7-7-transmission-media`, `7-8-switching`, `7-9-topology`, `7-10-computer-network`, `7-11-components-of-a-computer-network`, `7-12-network-models`, `7-13-congestion-control`, `7-14-ip-addressing`, `7-15-error-detection-and-correction`, `7-16-protocols`, `7-17-advance-networking-routing`, `7-18-some-others-topics`, `7-19-basic-networking-command-cisco`

**08-telecommunication**
`8-1-telecommunication`, `8-2-internal-backbone`

**09-operating-system**
`9-1-operating-system`, `9-2-process`, `9-3-deadlock`, `9-4-virtual-memory`, `9-5-paging`, `9-6-raid-structure`, `9-7-dos-operating-system`, `9-8-disk-scheduling`

**10-basic-linux**
`10-1-linux`, `10-2-some-important-linux-commands`, `10-3-key-board-shortcuts`

**11-digital-logic-design**
`11-1-number-system`, `11-2-binary-codes`, `11-3-boolean-algebra`, `11-4-karnaugh-map`, `11-5-logic-gates`, `11-6-binary-adder`, `11-7-multiplexer`, `11-8-flip-flops`, `11-9-encoder-and-decoder`, `11-10-register-and-counter`

**12-microprocessor-and-assembly-language**
`12-1-microprocessor`, `12-2-microprocessor-classification`, `12-3-8085-and-8086-microprocessor`, `12-4-assembly-language`

**13-software-engineering**
`13-1-characteristics-of-software-engineering`, `13-2-sdlc-models`, `13-3-requirement-engineering`, `13-4-software-testing`, `13-5-design-pattern`, `13-6-some-differences-in-software-engineering`

**14-discrete-mathematics**
`14-1-sets`, `14-2-propositional-logic`

**15-web-technology**
`15-1-website`, `15-2-html`, `15-3-css`, `15-4-javascript`, `15-5-jquery`, `15-6-ajax-and-json`, `15-7-asp-net`, `15-8-php`

**16-internet-of-things**
`16-1-iot`, `16-2-challenges-in-iot`

**17-cyber-security**
`17-1-cyber-security`, `17-2-types-of-cyber-attacks`, `17-3-types-of-cyber-attackers`, `17-4-digital-signature`, `17-5-encryption-and-decryption`, `17-6-algorithms`

**18-cloud-computing**
`18-1-cloud-computing`, `18-2-virtualization`, `18-3-aws`

**19-information-security**
`19-1-information-security`, `19-2-network-attacks`, `19-3-different-types-of-malwares`, `19-4-network-infrastructure-devices`, `19-5-cryptography`

**20-big-data**
`20-1-big-data`, `20-2-data-mining`

**21-data-center**
`21-1-data-center`, `21-2-virtual-machine-vm`, `21-3-short-questions`

**22-compiler-design**
`22-1-compiler`, `22-2-dfa-and-nfa`, `22-3-context-free-grammar`, `22-4-phases-of-a-compiler`

**23-automata-theory**
`23-1-automata`, `23-2-parsing`, `23-3-unambiguous-grammar`

**24-vlsi**
`24-1-vlsi-very-large-scale-integration`, `24-2-bipolar-junction-transistor`

**25-artificial-intelligence**
`25-1-artificial-intelligence`, `25-2-neural-network`, `25-3-turing-test`, `25-4-agent-and-environment`

**26-e-commerce-and-digital-marketing**
`26-1-e-commerce`, `26-2-electronic-data-interchange-edi`

**27-circuit-analysis**
`27-1-circuit`, `27-2-transistor`, `27-3-current`

**28-miscellaneous**
`28-1-data-science`, `28-2-data-mining-and-blockchain-and-bitcoin`

**29-ict-in-banking-sector**
`29-1-introduction`, `29-2-atm-card`, `29-3-bitcoin`, `29-4-switching-software`, `29-5-agent-banking`

**30-numerical-analysis**
`30-1-common-numerical-methods`

## Commit plan (minimum)
1. `feat(content): add syllabus types and chapter metadata`
2. `feat(content): add all sub-topic entries`
3. `feat(content): add registry helpers and loader map`
4. `test(content): add registry validation and check script`

## Done when
- [ ] 30 chapters and 169 sub-topics, matching the list exactly
- [ ] `check:content` runs inside `verify`
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `08-landing-and-syllabus-preview`
