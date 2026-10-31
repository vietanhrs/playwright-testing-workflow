# Step 04a — Optional Storybook application shell

After [UX design](step-04-ux-design.md), describe the persistent navigation and global context
that surround screens only when the approved journey needs them. This preview aid has no
separate approval gate. A feature with no shared chrome records N/A in the preview map.

## Inputs and outputs

Use UX states, the screen sitemap and shared design rules. Create or reuse one product-level
component contract at `docs/{project}/features/design/components/app-shell.md` and a Storybook
decorator in the host story source directory. Record their paths in
`docs/{project}/features/design/storybook.md`. Do not create a parallel standalone HTML shell.

## Contract

Specify navigation archetype, visible regions, active route, session/permission context and
content viewport. A side rail is one option; use the approved layout rather than assuming it.
Keep screen content distinct from shared chrome. Assign stable selectors through the component
and screen contracts, and use shared design tokens. Reuse the decorator across stories.

Reflect approved navigation only. A decorator may supply deterministic context; it must not
pretend to prove live authentication or routing. Later [walkthrough stories](step-05b-prototype.md)
may compose screens within it. Build and review it as part of the required
[Storybook preview](step-05a-storybook-preview.md).
