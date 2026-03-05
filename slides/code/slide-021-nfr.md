# NFR Template (measurable)

| ID    | Quality Attribute | Target       | Condition      | Rationale | Acceptance Criterion   |
|-------|-------------------|-------------|-----------------|-----------|-------------------------|
| NFR-1 | Latency           | < 300 ms p95| 500 RPS sustained | UX       | Load test passes        |
| NFR-2 | Availability      | 99.5%       | 28-day window   | SLA       | Uptime monitor         |
| NFR-3 | Security          | …           | …               | …         | Penetration test pass  |

- **Target:** measurable (number, %, threshold).
- **Condition:** under what load or scenario.
- **Acceptance Criterion:** how we verify (test, review, monitor).

Checkpoint 1 rubric: measurability of Target, Condition, and Acceptance Criterion.
