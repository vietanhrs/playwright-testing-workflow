# Condition coverage — example

Generated from SRS condition IDs and scenario # srs_ref comments.

9/11 conditions have explicit scenario references; 2 gaps.

Explicit links show authored test coverage, not execution success or proof that assertions exercise the condition. The reviewer must check meaning. Excluded scenarios do not cover conditions. API coverage is separate.

| Condition | State | TC IDs | Excluded TC IDs | Source |
|---|---|---|---|---|
| BR-01 | EXPLICIT | TC-REQUEST-001 | — | docs/example/features/srs/requests.md |
| BR-02 | EXPLICIT | TC-REQUEST-002a, TC-REQUEST-003 | — | docs/example/features/srs/requests.md |
| BR-03 | EXPLICIT | TC-REQUEST-004 | — | docs/example/features/srs/requests.md |
| NFR-01 | GAP | — | — | docs/example/features/srs/requests.md |
| NFR-02 | GAP | — | — | docs/example/features/srs/requests.md |
| UC-01-A1 | EXPLICIT | TC-JOURNEY-001 | — | docs/example/features/srs/requests.md |
| UC-01-E1 | EXPLICIT | TC-JOURNEY-001, TC-REQUEST-002a, TC-REQUEST-003 | — | docs/example/features/srs/requests.md |
| UC-01-E2 | EXPLICIT | TC-REQUEST-005 | — | docs/example/features/srs/requests.md |
| UC-01-F-TITLE | EXPLICIT | TC-REQUEST-004 | — | docs/example/features/srs/requests.md |
| UC-01-MAIN-S1 | EXPLICIT | TC-REQUEST-001 | — | docs/example/features/srs/requests.md |
| UC-01-MAIN-S2 | EXPLICIT | TC-JOURNEY-001, TC-REQUEST-001 | — | docs/example/features/srs/requests.md |
