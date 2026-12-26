# Computer Fundamentals

The Computer Fundamentals course of **Computer Science Practice**, a project with study material for
the Computer Engineering degree. It explains how a computer works inside, from bits to a simple
processor that you program on the page. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/fundamentos-computadores/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with circuits, maps, timing diagrams and state graphs. |
| Concepts | One card per concept. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 100 per topic (60 in four of them), at three levels, with hints and instant marking, and an exam per topic. You write numbers, functions, tables and programs. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Simulator | An invented processor to write programs and watch them run, step by step. |
| Tables | Powers of 2, hexadecimal, ASCII, Boolean laws, gates and instructions. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty topics in five blocks:

**Representing information**

1. [What a computer is](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-1/)
2. [Number systems and base conversion](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-2/)
3. [Natural numbers in binary](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-3/)
4. [Integers](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-4/)
5. [Numbers with a fractional part: fixed and floating point](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-5/)
6. [Text, images, sound and other codes](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-6/)

**Combinational circuits**

7. [Boolean algebra and logic functions](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-7/)
8. [Logic gates](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-8/)
9. [Simplifying with Karnaugh maps](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-9/)
10. [Blocks that select and encode](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-10/)
11. [Blocks that compute](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-11/)

**Sequential circuits**

12. [Memory and clock: flip-flops](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-12/)
13. [Registers, counters and RAM](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-13/)
14. [State graphs](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-14/)
15. [From graph to circuit](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-15/)

**From circuits to the processor**

16. [Controller and datapath](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-16/)
17. [Algorithms turned into circuits](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-17/)

**The computer**

18. [A simple processor](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-18/)
19. [Programming in machine code and assembly](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-19/)
20. [How computers are made faster](https://computer-science-practice.github.io/fundamentos-computadores/en/temario/tema-20/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
src/content/diagramas/   ← figures of the lessons
astro.config.mjs         ← course configuration
```

Circuits, maps, timing diagrams and graphs are drawn at build time, from the files in
`src/content/diagramas/` and from the exercises. The shared configuration, header, footer and
deployment come from the shared [toolkit](https://github.com/computer-science-practice/toolkit)
repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
