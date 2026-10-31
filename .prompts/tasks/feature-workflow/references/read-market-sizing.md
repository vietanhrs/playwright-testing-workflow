# Reading Strategy — Market Sizing

**Type code:** `market-sizing`
**Use when:** an input file is demand-side or macro market research — market size, growth,
target segments, or competitive positioning (as distinct from a per-flow competitor/UX
benchmark, which stays free-form or uses `problem-statement`-style reading).

---

## What to Extract

When reading a file of type `market-sizing`, extract in this order:

1. **Market sizing** — TAM/SAM/SOM figures and growth rate, with their methodology and as-of
   date; treat undated or unsourced figures as low-confidence, not as fact
2. **Macro/industry trends** — PESTEL-shaped observations material to the epic; skip anything
   the source itself flags as not applicable
3. **Target segments** — named segments, their size, key need (JTBD), and willingness to pay
   (SEG-xx candidates — feed into `stakeholders.md` if the segment maps to a system actor,
   otherwise note as market context)
4. **Competitor positioning** — competitor set and selection rationale, positioning axes used,
   and any SWOT content (S/W/O/T — a source with only S/W is incomplete evidence, not an error)
5. **Decision framing** — what choice or prioritization the source says this research was meant
   to inform; carry this into `current-state.md` framing, don't drop it
6. **Confidence/limitations** — any stated confidence level, staleness, or bias caveat per claim

## What to Ignore

- Per-flow UI/UX screenshots and step-by-step competitor flow descriptions — that's Research
  from Market (competitor benchmarking) territory, not sizing/positioning; note it exists but
  don't re-derive current-state facts from it here
- Marketing copy or vendor self-description with no supporting figure

## Notes

- A figure with no source or date is not usable as a confirmed fact — extract it but raise a
  gap in `docs/{project}/quality/srs-review/srs-review.md` (Type: Data Gap) rather than treating it as settled.
- If the source has no demand-side/primary-research section at all, note that gap explicitly —
  an absent signal is itself a finding, not something to silently skip.
- Do not recompute or reconcile TAM/SAM/SOM math yourself — extract the source's numbers and
  methodology as stated; flag inconsistencies as gaps instead of resolving them.
