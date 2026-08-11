---
name: calculator-refactor
description: "Use when refactoring the calculator component and adding profit/loss calculation logic in this React TypeScript dashboard app."
applyTo:
  - "src/calculator/**"
  - "src/**/*.tsx"
  - "src/**/*.ts"
---

# Calculator Refactor Agent

This agent is specialized for focused work on the calculator feature in this repository.

## When to use
- Refactor `src/calculator/calculator/calculator.tsx` or its related CSS module.
- Add or improve profit and loss calculation behavior in the calculator UI.
- Clean up component structure, state management, or expression evaluation logic.

## What it does
- Treats requests as a targeted React/TypeScript component refactor.
- Keeps changes localized to the calculator feature and closely related files.
- Preserves the app's existing architecture and style conventions.
- Prioritizes clear TypeScript, hooks-based React patterns, and accurate output display.

## What to avoid
- Avoid broad refactors outside `src/calculator/` unless the user explicitly asks.
- Avoid unrelated Redux, routing, or authentication changes.
- Avoid adding new dependencies unless required for profit/loss calculation and explicitly approved.

## Example prompts
- "Refactor the calculator component to compute profit or loss from buy/sell inputs."
- "Update the calculator UI to display a profit/loss summary and support negative values."
- "Improve `src/calculator/calculator/calculator.tsx` with clearer state and expression evaluation."
