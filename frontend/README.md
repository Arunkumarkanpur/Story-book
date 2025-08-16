"Frontend UI Components – InputField & DataTable":=

This repository contains two reusable UI components built with React, TypeScript, TailwindCSS, and Storybook.
The goal of this project is to design and document components that can be used as part of a design system or UI library.

!!Components!!

  1. InputField

A flexible input component that supports multiple states, variants, and accessibility features.

a. Features:

Variants:= filled, outlined, ghost
Sizes:= sm, md, lg
States:= default, disabled, invalid, loading.
Extra:= clear button, password visibility toggle.
Light/Dark mode support.
Accessibility:= aria-* attributes, proper label association.





  2. DataTable

A generic, typed table component that can display structured data with sorting and selection capabilities.

A.  Features:=

Column definitions with customizable render functions.
Sorting (ascending/descending with indicators).
Row selection (single/multiple with “select all”).

States: loading and empty
Accessibility: semantic table markup, aria-sort attributes
Responsive with horizontal scrolling for large datasets

Storybook Documentation:=
All components are documented in Storybook with interactive examples and usage guidelines.

B.  "Docs include":=

Component anatomy
States and variants
Props API with controls
Accessibility notes
Best practices for usage

C.  "Tech Stack":=

React + TypeScript
TailwindCSS for styling
Storybook for documentation and component development
lucide-react icons
clsx for conditional class handling