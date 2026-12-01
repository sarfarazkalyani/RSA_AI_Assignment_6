# Assignment 6 — Playwright Parallel Execution

## Objective

Compare how Playwright schedules the same tests with `fullyParallel` turned off and on.

## Setup

I ran the same four tests in two test files. Both runs had a worker limit of four. The only configuration change between runs was `fullyParallel`.

## Results

| Run | `fullyParallel` | Worker limit | Workers used | Result | Total time |
| --- | --- | ---: | ---: | --- | ---: |
| Baseline | `false` | 4 | 2 | 4 passed | 16.0 s |
| Fully parallel | `true` | 4 | 4 | 4 passed | 9.5 s |

## Observations

With `fullyParallel: false`, the two files ran at the same time, using one worker per file. Within each file, the second test started after the first finished.

With `fullyParallel: true`, all four tests started almost at the same time, each on a separate worker. Tests from the same file overlapped. The finish order also changed. For example, the test that increased the ticket count to three finished before the test that checked the default count of one.

In this comparison, the fully parallel run finished **6.5 seconds sooner**, taking about **41% less time**.

## Evidence

### Run 1 — Fully parallel off

![Baseline Playwright configuration](evidence/baseline-config.png)

![Baseline terminal output](evidence/baseline-terminal.png)

- [Baseline HTML report](https://sarfarazkalyani.github.io/RSA_AI_Assignment_6/playwright-report-baseline/index.html)

### Run 2 — Fully parallel on

![Fully parallel Playwright configuration](evidence/fully-parallel-config.png)

![Fully parallel terminal output](evidence/fully-parallel-terminal.png)

- [Fully parallel HTML report](https://sarfarazkalyani.github.io/RSA_AI_Assignment_6/playwright-report-fully-parallel/index.html)