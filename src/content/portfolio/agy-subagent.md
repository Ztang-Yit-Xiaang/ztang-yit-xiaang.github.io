---
title: "agy-subagent"
date: 2026-11-26
---

## A passing test with a missing row

Suppose two batches contain A, B and A, C. A merge that returns A, B, C passes a test for the presence of every ID. It also loses a record. Try the three stages above. This small example illustrates why I want a reviewer to read the original requirement even after the implementer reports a passing test.

## How a task changes hands

In [agy-subagent](https://github.com/Ztang-Yit-Xiaang/agy-subagent), Claude Code coordinates the work. GPT and Gemini can work with separate contexts, exchanging written artifacts. A plan names the expected behavior. An implementer supplies changes and checks. An independent reviewer can reconstruct the expected answer before reading the implementation’s explanation.

For the merge, I would put the exact sequence A, B, A, C in the acceptance check. A failure then points to a specific mismatch in multiplicity or order. The reviewer can ask for a correction and rerun the check.

## What a reader can verify

The [workflow guide](https://github.com/Ztang-Yit-Xiaang/agy-subagent/blob/main/README.md) describes the planning, audit, claims and report files that travel with a task. The illustration here uses fixed inputs. It makes no calls to a coding agent. Measurements from an earlier workflow cannot establish the performance of this version.
