# Step 00 — Create an epic workspace

Resolve `{project}`, `{epic}` and `{feature-slug}` using [the path guide](references/path-rule.md).
Read existing project context and documentation before creating folders. Reuse an existing
workspace and canonical documents; do not overwrite them or duplicate approved requirements.

Create `docs/{project}/epics/{epic}/index.md` from [the epic manifest](../epic-template/index.md).
Copy only the input-stage directories needed for this epic. Register evidence in their input
indexes with source, revision/date and purpose. The `51-radd/outputs/` directory may hold
working notes, but BRD/SRS live at their canonical product paths.

For a project that already organizes evidence under `features/bs/` and `features/bp/`, link
those inputs from the epic manifest instead of copying them. All new design and quality outputs
use the layered paths. Record chosen locations and unresolved setup questions before Step 01/50.
