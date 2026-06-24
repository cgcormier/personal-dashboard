<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
at specs/002-todo-list/plan.md
<!-- SPECKIT END -->

## Spec Kit Usage

When the user gives broad product or implementation direction, prefer the
GitHub Spec Kit workflow before coding. Treat phrases such as "build a module",
"plan this feature", "implement this dashboard area", "add an integration",
"make this extensible", or other multi-file/product-scope requests as signals
to use the relevant Spec Kit agent (`speckit-specify`, `speckit-plan`,
`speckit-tasks`, `speckit-analyze`, `speckit-converge`, or
`speckit-implement`) unless the user explicitly asks for a direct small edit.

Use normal direct editing for narrow, mechanical changes such as copy updates,
small styling fixes, one failing test, or localized plumbing where a full spec
cycle would add process without improving clarity.
