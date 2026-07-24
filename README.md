# 🤖 Dev Workflow Agent — Claude Code Plugin

A Claude Code CLI plugin that acts as a **Senior Software Development Workflow
Orchestration Agent**. Covers the full SDLC — from requirements to release.

## Installation

```bash
# Global install (all projects)
claude plugin add ./claude-dev-agent-plugin

# Project-scoped install (commit with your repo)
claude plugin add ./claude-dev-agent-plugin --project

# Install from GitHub
claude plugin add github:your-username/claude-dev-agent-plugin
```

## Available Commands

| Command | Description |
|---------|-------------|
| `/dev-workflow-agent:plan-requirements <idea>` | Structure requirements, epics, tasks |
| `/dev-workflow-agent:review-code <code>` | Full prioritised code review |
| `/dev-workflow-agent:create-test-plan <feature>` | Comprehensive test plan |
| `/dev-workflow-agent:debug-issue <error>` | Evidence-based debugging |
| `/dev-workflow-agent:write-docs <topic>` | Generate any documentation type |
| `/dev-workflow-agent:release-checklist <version>` | Full release checklist |
| `/plan <idea>` | Quick shortcut for planning |
| `/review <code>` | Quick shortcut for code review |

## Plugin Management

```bash
claude plugin list                              # List installed plugins
claude plugin details dev-workflow-agent        # View plugin info
claude plugin remove dev-workflow-agent         # Uninstall
/reload-plugins                                 # Hot-reload after edits
```