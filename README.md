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

## Test timing

Times are in seconds from the first test start in each run, based on the saved Playwright HTML reports.

| Test | Baseline start → finish | Fully parallel start → finish |
| --- | ---: | ---: |
| Browse Events link is visible after sign-in | 0.012 → 10.204 | 0.007 → 4.877 |
| Browse Events opens the events page | 10.800 → 13.285 | 0.000 → 7.076 |
| The booking form starts at one ticket | 0.000 → 10.892 | 0.041 → 7.514 |
| Clicking plus twice increases the ticket count to three | 11.489 → 14.899 | 0.000 → 6.726 |

## Observations

With `fullyParallel: false`, the two files ran at the same time, using one worker per file. Within each file, the second test started after the first finished.

With `fullyParallel: true`, all four tests started within 0.041 seconds of one another, each on a separate worker. Tests from the same file overlapped. The finish order also changed. For example, the test that increased the ticket count to three finished before the test that checked the default count of one.

In this comparison, the fully parallel run finished **6.5 seconds sooner**, taking about **41% less time**.

## Evidence

### Run 1 — Fully parallel off

![Baseline Playwright configuration](evidence/baseline-config.png)

![Baseline terminal output](evidence/baseline-terminal.png)

### Run 2 — Fully parallel on

![Fully parallel Playwright configuration](evidence/fully-parallel-config.png)

![Fully parallel terminal output](evidence/fully-parallel-terminal.png)