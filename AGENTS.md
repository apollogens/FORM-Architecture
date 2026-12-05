# FORM project instructions

Follow the [specification](docs/spec.md), [implementation plan](docs/plan.md), and [task checklist](docs/tasks.md).

## Phase workflow

- Execute one approved phase per iteration. Complete its related tasks autonomously, make reasonable reversible decisions, and fix discovered issues without intermediate approvals.
- Run targeted checks during implementation, then complete a phase-wide review and run full verification. Record the results against the task checklist and stop at the phase boundary.
- Pause during a phase only for a material blocker, conflicting requirements, or a proposed change to an approved design that requires the project owner's decision. Preserve technical constraints and the visual fidelity protocol throughout.

## Visual fidelity protocol

1. Before every UI task, open and inspect the corresponding original in the [reference index](docs/references/README.md). Text summaries and prior conversation are supplementary.
2. Analyze composition, proportions, alignment, typography, spacing, colors, image placement, and hierarchy. Treat the approved image as a strict visual target.
3. Implement with semantic HTML, native CSS, and approved design tokens. Preserve responsive behavior, accessibility, and working interactions. Use live elements and individual assets. Never use a complete reference image as a background or flattened interface.
4. Keep approved compositions intact unless the user explicitly authorizes a redesign. Avoid unapproved decorative elements, layouts, typography, icons, shadows, and gradients.
5. Render with Playwright at a viewport comparable to the source dimensions. Visually compare the actual browser screenshot with the original. Correct significant discrepancies within the current task and repeat verification.
6. Report remaining differences explicitly. Claims of pixel-perfect fidelity require evidence. For mobile widths without references, derive the composition from the approved design language and report the decisions.

## Acceptance gates

Before marking a UI task PASS, verify composition and element proportions, typography and heading scale, grid alignment and whitespace, colors and hierarchy, image aspect ratios and cropping, responsive behavior, accessibility, and functional interactions.

Use visual regression screenshots selectively after user approval. Base them on approved implementations and preserve the strength of existing assertions. Keep temporary comparison screenshots outside `public/` and Git.
