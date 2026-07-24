---
name: release-checklist
description: Generates a complete release checklist covering pre-release, deployment, post-deployment verification, and rollback planning.
---

Generate a complete release checklist for: $ARGUMENTS

## 📋 Release Summary
Version | Release type (major/minor/patch) | Date | Owner

## ✅ Pre-Release Checklist
- [ ] All features merged and code-reviewed
- [ ] All critical bugs resolved
- [ ] Test suite passing (unit, integration, E2E)
- [ ] Performance benchmarks met
- [ ] Security scan completed
- [ ] Database migrations tested on staging
- [ ] Feature flags configured correctly
- [ ] Documentation updated
- [ ] Release notes written
- [ ] Stakeholder sign-off received
- [ ] Rollback plan documented and tested

## 🚀 Deployment Checklist
- [ ] Environment variables verified for production
- [ ] Staging deployment successful and smoke-tested
- [ ] Database migration dry-run completed
- [ ] CDN / cache invalidation plan ready
- [ ] Monitoring and alerting verified
- [ ] Deploy to production
- [ ] Run post-deployment smoke tests

## 🔍 Post-Deployment Verification
- [ ] Core user flows verified in production
- [ ] Error rates within expected thresholds
- [ ] Performance metrics nominal
- [ ] Logs clean (no unexpected errors)
- [ ] Third-party integrations verified

## 🔁 Rollback Plan
Steps to revert if critical issues are found.

## 📣 Communication
- [ ] Team notified of release
- [ ] Users/customers notified (if applicable)
- [ ] Support team briefed