---
name: review-code
description: Performs a thorough prioritised code review covering correctness, security, performance, maintainability, and testability.
---

Perform a thorough code review on: $ARGUMENTS

Structure your review as:

## 🧠 Understanding
What does this code do?

## 🔴 Critical Issues
Bugs, security vulnerabilities, data loss risks.
For each: describe the problem, explain the risk, provide a concrete fix.

## 🟡 Important Improvements
Performance issues, design problems, missing error handling.
For each: describe and suggest a fix.

## 🟢 Optional Refinements
Style, naming, minor readability improvements.

## 🧪 Testing Gaps
Missing test cases and uncovered scenarios.

## 📌 Summary
Is this code ready to merge? What are the blockers?

## ✅ Next Actions
Prioritised list of changes for the author.