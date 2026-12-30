# Local design references

`awesome-design-md/` is the complete tracked source tree of
[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md),
vendored without modifications from commit
`fcc70284932276d085f01ef9f83edde90b1258cb` on 2026-12-01.
It includes 84 reference directories, upstream documentation, assets and MIT
license. Git history lives in the ignored `.tmp/awesome-design-md-upstream`
checkout; the vendored tree intentionally contains no nested Git repository.

## How to use it

1. Establish the product, audience, required workflows and reference direction.
2. Read `awesome-design-md/README.md` to choose relevant references, then read
   the actual `design-md/<brand>/DESIGN.md` and associated assets. For operational
   products start by comparing Linear, Stripe, Mercury, Revolut and Airtable;
   check whether a reference describes a marketing page or an application.
3. Use one primary visual direction. Extract typography, spacing, density,
   surfaces, navigation and interaction patterns; do not combine every brand.
4. Adapt to the requested language, RTL, data and mobile interaction needs.
   Actual product behavior and accessibility take precedence over a decorative
   inspiration shot. Pinterest/Dribbble are optional visual discovery sources,
   not proof that a component is usable.

The reference library is local source material for customization. It is not
automatically concatenated into every generation prompt or registered as 84
new selectable design systems. OpenDesign's existing Design System selection
continues to supply the chosen brand context. To use a particular local file
for a generation, attach its content as project context or import/adapt it
through the existing Design System workflow.

The shared runtime quality baseline is maintained in
`packages/contracts/src/prompts/product-ui-quality.ts`. It reaches daemon
classic/slim, API/BYOK and OD Next prompt composition. It covers app-shell
composition, typography, spacing, icon/button alignment, desktop tables/mobile
cards, form helper-row alignment, select padding and stepper states. This is
model guidance, not a deterministic layout validator.

The owner-requested review policy also requires the agent to inspect each
generated UI at representative 390/768/1440px widths, exercise relevant states,
and fix observed defects within at most two focused correction rounds before
delivery. The same policy reaches the structured native Bundle head and resumed
production turns. The final message names actual checks and unresolved items.
If the runtime has no renderer/browser, the agent must report that limitation;
this policy does not supply a tool or pretend that unperformed checks passed.

## Updating the snapshot

Fetch the upstream checkout, review the target commit and license, export its
tracked tree with `git archive`, and compare it with this snapshot before
replacing files. Update the pinned commit and date above. Keep upstream files
unaltered so provenance and future comparisons remain clear.
