# Interactive Demo Opportunities

Slides that would benefit from an interactive demo (click-through, state machine, or visualisation). Demos open via the **Demo** bubble in the slide header.

| Slide | Topic | Demo idea |
|-------|--------|-----------|
| **017** | C4 Model: Four Levels | **C4 zoom** — Click through Context → Container → Component; same system, increasing detail. ✅ |
| **018** | C4 Context Diagram | **Context notation** — Click person/system/external to see STRIDE-style description. ✅ |
| **028** | Sync vs Async | **Decision helper** — Need result? Duration? Fan-out? → suggest sync vs async. ✅ |
| **042** | Saga: Choreography vs Orchestration | **Saga flow** — Step Reserve → Pay → Order; trigger failure, show compensation in reverse order. ✅ |
| **043** | Outbox Pattern | **Outbox flow** — Animate: request → DB tx (business + outbox) → commit → relay → publish → consumer. ✅ |
| **051** | Retry with Jitter | **Retry simulator** — Failure toggle; send request; see exponential backoff + jitter on timeline. ✅ |
| **052** | Circuit Breakers | **Circuit state machine** — Closed → Open → Half-Open; Send request, Simulate failure, Wait. ✅ |
| **078** | STRIDE Threat Model | **DFD + STRIDE** — User, Login, User store; click element → threats + mitigations. ✅ |
| **086** | Distributed Tracing | **Trace tree** — One request, 3 services; trace-id and span tree with timings. ✅ |
| **107** | RAG Architecture | **RAG pipeline** — Query → embed → search → prompt → answer; toggle good/bad retrieval. ✅ |

**Implementation pattern:** Demo bubble (e.g. teal/blue) opens an overlay with an iframe pointing to `demos/<name>.html`. Each demo is a self-contained HTML+JS file.
