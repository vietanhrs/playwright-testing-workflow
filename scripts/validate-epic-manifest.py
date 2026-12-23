#!/usr/bin/env python3
"""validate-epic-manifest — structural check on every docs/<project>/epics/<epic>/index.md.

Checks (see .prompts/tasks/epic-template/index.md "Row rules" for the authoritative spec):
  1. Status is one of todo / draft / approved / superseded.
  2. Approval date present iff Status is approved/superseded, and parseable (YYYY-MM-DD).
  3. approved/superseded rows resolve to an existing repo-relative file path.
  4. No duplicate Artifact paths within one manifest.

Structural validation only — it cannot judge whether an approved doc is actually good.
An epic dir with no index.md yet is skipped, not an error (retrofitting existing epics
is out of scope; the manifest is mandatory only for epics created after this landed).

Exit 1 (naming every violation) on any check failure; exit 0 otherwise.
"""
import datetime as dt
import re
import sys
from pathlib import Path

STATUSES = {"todo", "draft", "approved", "superseded"}
ROW_RE = re.compile(r"^\|(.+)\|\s*$")


def repo_root() -> Path:
    return Path(__file__).resolve().parent.parent


def strip_html_comments(text: str) -> str:
    return re.sub(r"<!--.*?-->", "", text, flags=re.DOTALL)


def parse_rows(text: str):
    """Yield (line_no, cells) for each table row under '## Rows', skipping header/separator."""
    lines = text.splitlines()
    in_rows_section = False
    in_table = False
    for i, raw in enumerate(lines, start=1):
        line = raw.strip()
        if line.startswith("## "):
            in_rows_section = line.lower() == "## rows"
            in_table = False
            continue
        if not in_rows_section:
            continue
        m = ROW_RE.match(line)
        if not m:
            in_table = False
            continue
        cells = [c.strip() for c in m.group(1).split("|")]
        if not in_table:
            # first row hit is the header; the row after it is the '---' separator
            in_table = True
            continue
        if set("".join(cells)) <= set("-: "):
            continue  # separator row
        yield i, cells


def unquote(path: str) -> str:
    return path.strip("`").strip()


def validate_manifest(root: Path, manifest: Path) -> list[str]:
    errors: list[str] = []
    rel = manifest.relative_to(root)
    text = strip_html_comments(manifest.read_text(encoding="utf-8"))

    seen_paths: dict[str, int] = {}
    for line_no, cells in parse_rows(text):
        if len(cells) != 5:
            errors.append(f"{rel}:{line_no} — row must have exactly 5 columns: {cells}")
            continue
        artifact, gate, owner, status = cells[0], cells[1], cells[2], cells[3]
        approval_date = cells[4] if len(cells) > 4 else ""
        path_str = unquote(artifact)

        if not gate or not owner:
            errors.append(f"{rel}:{line_no} — gate and owner are required")
        target = (root / path_str).resolve()
        if not path_str or root.resolve() not in target.parents or re.search(r"[?#*\[\]]", path_str):
            errors.append(f"{rel}:{line_no} — invalid artifact path: {path_str}")

        if status not in STATUSES:
            errors.append(
                f"{rel}:{line_no} — status '{status}' not in {sorted(STATUSES)} (path: {path_str})"
            )

        if status in ("approved", "superseded"):
            if not approval_date:
                errors.append(f"{rel}:{line_no} — status '{status}' requires an Approval date (path: {path_str})")
            else:
                try:
                    parsed = dt.date.fromisoformat(approval_date)
                    if parsed.isoformat() != approval_date:
                        raise ValueError("Noncanonical date")
                except ValueError:
                    errors.append(f"{rel}:{line_no} — Approval date '{approval_date}' is not YYYY-MM-DD (path: {path_str})")

            if not path_str:
                errors.append(f"{rel}:{line_no} — status '{status}' row has no Artifact path")
            elif not (root / path_str).is_file():
                errors.append(f"{rel}:{line_no} — status '{status}' but path does not exist: {path_str}")
        else:
            if approval_date:
                errors.append(
                    f"{rel}:{line_no} — status '{status}' must not carry an Approval date (path: {path_str})"
                )

        if path_str:
            if path_str in seen_paths:
                errors.append(
                    f"{rel}:{line_no} — duplicate Artifact path (first seen line {seen_paths[path_str]}): {path_str}"
                )
            else:
                seen_paths[path_str] = line_no

    return errors


def main() -> int:
    root = repo_root()
    manifests = sorted(root.glob("docs/*/epics/*/index.md"))
    epic_dirs = sorted(p for p in root.glob("docs/*/epics/*") if p.is_dir())

    if not manifests:
        print(f"No epic manifests found ({len(epic_dirs)} epic dir(s), none have index.md yet).")
        return 0

    all_errors: list[str] = []
    for manifest in manifests:
        all_errors.extend(validate_manifest(root, manifest))

    skipped = len(epic_dirs) - len(manifests)
    if all_errors:
        print(f"validate-epic-manifest: {len(all_errors)} violation(s):")
        for err in all_errors:
            print(f"  {err}")
        return 1

    print(
        f"validate-epic-manifest: OK — {len(manifests)} manifest(s) valid "
        f"({skipped} epic dir(s) skipped, no index.md yet)."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
