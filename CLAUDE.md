# MyPortfolio — Project Instructions

## 1. Project Overview

This repository contains my personal portfolio website.

The website showcases my professional identity, technical skills, experience, projects, achievements, and contact information.

The objective is to maintain a high-quality, visually consistent, responsive portfolio while keeping the implementation maintainable and performant.

## 2. Mandatory Initial Inspection

Before making changes to an unfamiliar area of the project:

1. Inspect the relevant directory structure.
2. Read package.json and identify the framework, dependencies, scripts, and build tooling.
3. Inspect the existing implementation of the affected page or component.
4. Identify the existing design tokens, styling conventions, and component patterns.
5. Trace relevant data dependencies and component relationships.
6. Check Git status before modifying files, if Git is available.

Never assume that the project uses a particular framework, folder structure, styling library, or data format without verifying it.

## 3. Preserve Existing Functionality

Treat the existing implementation as the source of truth for the website's architecture and behavior.

Unless explicitly requested:

- Preserve the existing visual theme.
- Preserve typography, colors, spacing, and layout conventions.
- Preserve animations and interactive behavior.
- Preserve responsive behavior across desktop, tablet, and mobile.
- Preserve existing routes and navigation.
- Preserve existing integrations and functionality.
- Avoid unrelated refactoring.
- Avoid replacing working components unnecessarily.

## 4. Coding Standards

- Follow the conventions already used in the repository.
- Reuse existing components and utilities when appropriate.
- Avoid unnecessary dependencies.
- Avoid duplicated logic and duplicated portfolio data.
- Keep components focused and maintainable.
- Use appropriate TypeScript types if the project uses TypeScript.
- Handle errors explicitly where appropriate.
- Do not suppress errors merely to make checks pass.
- Never hardcode secrets or credentials into source code.

## 5. Portfolio Data Integrity

When updating professional information from my resume:

- Treat the provided resume as the source of truth for resume-related facts.
- Do not invent employment history, dates, qualifications, achievements, or performance metrics.
- Preserve factual meaning while improving presentation.
- Identify conflicting or ambiguous information instead of guessing.
- Update the existing data source rather than creating competing copies.
- Check that the updated data is reflected in all relevant sections.

## 6. Implementation Workflow

For each task:

### Before implementation
- Understand the requested outcome.
- Inspect relevant source files.
- Identify dependencies and potential side effects.
- Produce a short implementation plan for changes spanning multiple components.

### During implementation
- Make the smallest complete set of changes.
- Follow existing architecture and styling conventions.
- Avoid changing unrelated files.
- Keep the implementation consistent across affected sections.

### After implementation
- Review the modified files.
- Run relevant linting, type-checking, tests, and build commands when available.
- Check for broken imports, incorrect data references, and unintended layout changes.
- Report any checks that failed or could not be run.
- Summarize the changes and list the files modified.

## 7. Scope Control

Only modify files required to complete the requested task.

Do not deploy the website, modify production infrastructure, change environment variables, or perform destructive operations unless explicitly authorized.

## 8. Context Management

Use repository inspection to obtain current facts rather than relying on assumptions.

Read only the files needed for the current task, expanding the investigation when dependencies require it.

For significant architectural changes, update the relevant documentation so future tasks can use the latest project information.

Do not create documentation that merely duplicates information already maintained accurately elsewhere.

## 9. Technical Documentation Reference

Consult the following documentation files for verified technical details before making changes:

- **docs/TECH_STACK.md** — Framework versions, dependencies, scripts, package manager, build config, linting, env vars
- **docs/ARCHITECTURE.md** — Entry points, component hierarchy, data flow, styling/animation architecture, external integrations
- **docs/ENGINEERING_RULES.md** — Package manager commands, development commands, git workflow, code conventions, validation gates
- **docs/DEVELOPMENT_WORKFLOW.md** — Setup, daily workflow, common tasks, troubleshooting, deployment notes
- **docs/DESIGN_SYSTEM.md** — Color palette, typography, spacing, components, dark mode, icons, accessibility

**Before executing commands or making changes:**
1. Consult the relevant documentation for the current task
2. Verify actual repository configuration (package.json, config files) before running commands
3. Use the established package manager (**pnpm**)
4. Preserve existing architecture and design conventions
5. Avoid unrelated changes
6. Run appropriate validation (`pnpm run lint`, `pnpm run build`) and report actual results