# Slide image enhancement audit

Slides that would benefit from adding an image (diagram, flowchart, or illustration). Images go in `slides/assets/` and are referenced as `src="assets/filename.png"` (or `.svg` / `.webp`) inside `<div class="slide-body">`. Use `<figure class="slide-figure">` for an image + caption.

**Excluded from this list:** Cover, week/day separators, recaps, wraps, lab instructions, thank-you, and purely procedural slides (e.g. “How to read this deck”). Focus is on **concept** slides where a visual would clarify structure, flow, or comparison.

---

## High priority — concepts that are strongly visual

| Slide | Title | Suggested image |
|-------|--------|------------------|
| **012** | The Dual-Track Model | Two parallel tracks (Discovery / Delivery) with arrows showing overlap and feedback. Classic “dual track” diagram. |
| **017** | C4 Model: Four Levels | Single diagram showing zoom: one box (Context) → exploded to containers → one container exploded to components. *(Demo exists; a static “zoom levels” image still helps.)* |
| **018** | C4 Context Diagram: Notation | Example context diagram: person, system box, external system, labelled arrows. *(Demo exists; static reference image helps.)* |
| **027** | Context Mapping Patterns | Context map: bounded contexts as bubbles with arrows; labels ACL, Shared Kernel, Published Language, Upstream/Downstream. |
| **028-monolith-microservices** | Monolith vs Microservices | Side-by-side: one deployable vs many services; optional “structured monolith” as middle. |
| **037** | DB-per-Service: The Principle | Simple diagram: Service A → DB A, Service B → DB B; no cross-DB arrows; data sharing via API/events. |
| **040** | CQRS: Read/Write Separation | Split diagram: Write model (commands) vs Read model (projections); arrow from write to read “eventually”. |
| **042** | Saga: Choreography vs. Orchestration | Flow: Reserve → Pay → Order with optional “orchestrator” vs “events” variant. *(Demo exists; static flow image helps.)* |
| **043** | The Outbox Pattern | Flow: Request → DB tx (business + outbox row) → Commit → Relay → Broker → Consumer. *(Demo exists; static diagram reinforces.)* |
| **053** | Bulkhead Isolation | Ship bulkhead metaphor or diagram: separate thread/connection pools per dependency so one leak doesn’t flood all. |
| **054** | Gateway and BFF Patterns | Architecture: clients → Gateway (or multiple BFFs) → backend services. |
| **056** | Dependency Graphs & Blast Radius | Small directed graph: services as nodes, edges = “calls”; optionally highlight high fan-in/fan-out node. |
| **072** | Cloud Architecture vs. C4 | Side-by-side or overlay: C4 containers vs cloud resources (VPC, subnet, AZ, LB). |
| **073** | VPCs, Subnets & Availability Zones | Region with 2 AZs; VPC; public vs private subnets; Internet Gateway / NAT. |
| **074** | Egress, Peering & Private Endpoints | Diagram: VPC egress, VPC peering, private link to service. |
| **078** | Running a STRIDE Threat Model | Simple DFD: User → Login → User store with trust boundary. *(Demo exists; static DFD helps.)* |
| **086** | Distributed Tracing | Trace tree: one request, spans for Gateway → Service A → Service B, with trace-id. *(Demo exists; static tree helps.)* |
| **106** | Why RAG? The Context Window Problem | Diagram: large doc corpus vs small context window; “retrieve relevant chunks → inject into prompt”. |
| **107** | RAG Architecture Overview | Pipeline: Query → Embed → Vector search → Retrieve → Prompt → LLM. *(Demo exists; static pipeline helps.)* |
| **119** | WBS: Work Breakdown Structure | Example WBS tree: Delivery Area → Work Package → Work Item (2–3 levels). |
| **120** | Milestone Gates & Critical Path | Simple Gantt or network diagram with critical path highlighted and milestone gates. |

---

## Medium priority — image would clarify

| Slide | Title | Suggested image |
|-------|--------|------------------|
| **025** | DDD-lite: Why Bounded Contexts? | Bounded contexts as overlapping or adjacent “blobs” with clear boundaries. |
| **026** | DDD-lite: Aggregates & Domain Events | Aggregate as consistency boundary; events leaving the boundary. |
| **029** | REST vs. gRPC vs. Event Streaming | Comparison table or three-column visual (sync request/response, streaming, async events). |
| **039** | DB-per-Service Trade-offs | Same style as 037 but emphasising trade-offs: duplication, eventual consistency, no cross-DB joins. |
| **041** | CQRS: Projections & Eventual Consistency | Event flow into projections; multiple read models from same stream. |
| **050** | Timeout Budgets | Chain of timeouts (e.g. gateway 100ms, service 80ms, DB 50ms) showing budget allocation. |
| **051** | Retry with Jitter | Timeline of retries with backoff + jitter. *(Demo exists; static “good vs bad” retry timeline helps.)* |
| **052** | Circuit Breakers | State diagram: Closed → Open → Half-Open. *(Demo exists; static state diagram helps.)* |
| **055** | Gateway: Rate Limiting & Auth Offloading | Request path: client → Gateway (auth, rate limit) → backend. |
| **072-deployment-options** | On-Prem, Cloud & Hybrid Deployment | Three deployment shapes: on-prem, cloud, hybrid. |
| **077** | Threat Modelling: STRIDE | STRIDE checklist or simple DFD with one or two threat labels. |
| **085** | Metrics: RED and USE Methods | RED (Rate, Errors, Duration) and USE (Utilisation, Saturation, Errors) as two small diagrams or icons. |
| **087** | SLOs, SLIs & the Error Budget | Error budget as “burn-down” or gauge (e.g. 0.5% budget, consumed over time). |
| **096** | LLM Architecture Patterns | Chaining, function calling, context window as small diagrams. |
| **108** | Document Ingestion & Chunking | Doc → chunks (overlap) → vectors. |
| **109** | Embedding Models & Vector Stores | Embedding space with similar chunks clustered. |
| **110** | Retrieval: Similarity, Hybrid & Reranking | Pipeline: query → vector + keyword → rerank → top-K. |
| **111** | Generation & Context Injection | Prompt = instruction + retrieved chunks + query; LLM → answer. |
| **121** | Capacity Modelling | Simple graph: load vs latency or load vs throughput; knee of curve. |

---

## Lower priority — optional

| Slide | Title | Suggested image |
|-------|--------|------------------|
| **015** | NFR Taxonomy: FURPS+ and ISO 25010 | Taxonomy tree or two columns (FURPS+ vs ISO 25010). |
| **060** | How Peer Review Works Today | Simple workflow: submit → review → feedback loop. |
| **061** | Peer Review Rubric: Dimensions | Rubric as table or radar/spider chart. |
| **066** | ADR Checklist | Checklist or template layout. |
| **083** | Observability vs. Monitoring | Three pillars (logs, metrics, traces) or “observability” vs “monitoring” contrast. |
| **090** | Go-Live Readiness Framework | Checklist or maturity-style diagram. |
| **112** | RAG Evaluation: Four Dimensions | Four quadrants or dimensions (relevance, faithfulness, etc.). |
| **118** | Estimation: Why It's an Architecture Concern | Estimation funnel or WBS → estimate flow. |
| **123** | Architecture Pack: Completeness Checklist | Checklist or “pack” contents visual. |

---

## Summary counts

- **High priority:** 20 slides (strongly visual concepts).
- **Medium priority:** 20 slides (image would clarify).
- **Lower priority:** 9 slides (optional).

**Total:** 49 slides could be enhanced with images. Start with the high-priority set; many can use a single reference diagram (e.g. C4, CQRS, Outbox, RAG pipeline) that can be reused or adapted across slides.
