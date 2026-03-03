---
title: "Flaky Tests in CI: A Pragmatic Triage Playbook"
date: "2026-03-03"
summary: "How I turn reruns into quality signals: detection, quarantine, root-cause buckets, and prevention gates."
tags: ["SDET", "FlakyTests", "QualitySignals"]
---

## Why flaky tests hurt more than failures

A failing test is honest. A flaky test is a liar.

When a test fails consistently, the signal is clear: something is broken. When a test alternates between pass and fail on the same code, it erodes trust in the entire suite. Engineers start clicking "re-run" without investigating. The CI pipeline becomes a slot machine. Real regressions hide in the noise.

Flaky tests corrupt quality signals at their source.

## A working definition

A test is flaky if it can both pass and fail under the same code and the same environment. The key constraint is *same code*—if you're seeing nondeterminism without a code change, you have a flaky test.

In practice I use a simpler operational definition: **a test is flaky if its rerun-pass rate exceeds 0% and is less than 100% over a 14-day rolling window**.

## The five-step triage loop

### 1. Detect

You can't fix what you can't measure. The minimum signal is rerun history per test identifier. Capture:

- Total runs
- Pass count, fail count, rerun count
- Rerun-pass rate (passes after at least one prior failure on the same commit)

A rerun-pass rate above ~5% is your flaky threshold. Tune it to your suite's baseline.

### 2. Classify

Flaky failures cluster into a small set of root causes:

| Bucket | Typical symptoms |
|---|---|
| **Timeout / slow** | Assertion wait exceeded, CI runner variability |
| **Race condition** | Order-dependent state, async without proper await |
| **Network / external** | Calls to real APIs, DNS, third-party services |
| **Data pollution** | Shared state leaking between tests |
| **Environment** | Port conflicts, missing fixtures, Docker variability |

Automated classification is possible with log pattern matching. For most suites, 80% of flakes fall into the first two buckets.

### 3. Quarantine

Before you fix, stop the bleeding. Quarantined tests:

- Still run in CI
- Do **not** block the main pipeline
- Generate a dedicated report

Quarantine is not deletion. It buys you time to fix without holding up deploys.

### 4. Fix

Fix in order of impact:

1. **High rerun-pass rate + blocks mainline** → fix first
2. **High rerun-pass rate + in quarantine** → fix next sprint
3. **Low rerun-pass rate** → monitor, log, defer

Common fixes:

- Replace fixed sleeps with explicit waits (Playwright's `waitForSelector`, pytest's retry fixtures)
- Isolate test data per test (unique IDs, transactions with rollback)
- Mock external dependencies at the integration boundary
- Add test-level timeouts that fail fast instead of hanging

### 5. Prevent

Fixing without prevention means the bucket fills again. Gates that work:

- **Lint rule**: ban `time.sleep()` / `Thread.sleep()` outside approved modules
- **New-test flaky gate**: run new tests 3× on PR; fail if any rerun-pass
- **Quarantine trend**: alert when quarantine list grows week-over-week
- **Flaky rate SLO**: <2% rerun-pass rate across the full suite

## Metrics I track weekly

| Metric | Target |
|---|---|
| Suite flaky rate | < 2% |
| Rerun-pass rate (p95) | < 10% |
| Quarantine list size | Trending down |
| Time-to-triage | < 1 business day |
| Time-to-fix (P1 flakes) | < 1 sprint |

## Closing

Flaky tests are a tax on engineering velocity. The triage loop—detect, classify, quarantine, fix, prevent—turns a noisy signal into an actionable backlog.

Next up: building an automated **Flaky Analyzer** that reads JUnit XML + failure logs, scores each test, and outputs a Markdown report artifact directly in CI.
