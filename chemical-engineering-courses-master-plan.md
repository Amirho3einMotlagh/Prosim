# Chemical Engineering Courses — Master Development Plan

**Project:** Chemical Engineer Courses  
**Reference initiative:** Prosimergy / Process Synergy (name and integration details to be confirmed)  
**Version:** 0.1 — consolidated working baseline  
**Date:** 2026-12-31  
**Audience:** project collaborators, curriculum architects, subject-matter experts, product and software development teams  
**Status:** ready for internal sharing and review; historical curriculum inventory not yet reconciled  
**Document language:** English, with original Persian titles preserved where available.

> This document consolidates the project decisions visible in the available shared conversation context and translates them into an actionable delivery plan. It is not a verbatim export of all historical assistant responses. Proposed implementation details are identified as such. Do not treat an unverified curriculum title, milestone, technology choice or staffing assumption as an approved decision.

## 1. Executive summary

Build an encyclopedic, practical, deeply structured learning platform for chemical engineers, covering the competencies required from junior engineer through senior specialist, engineering manager, plant manager and industrial executive. The platform should serve all relevant process industries rather than being limited to conventional university chemical engineering subjects.

The organizing concept is a curriculum of **50 course families**, with a detailed hierarchy of domains, topics and learning pages. Each approved learning topic should eventually have its own educational page in a web application. The shared project is also intended to support collaboration in relation to the Prosimergy / Process Synergy initiative.

The immediate priority is to recover and reconcile the historical curriculum, particularly families 32–47, before committing a canonical taxonomy or mass-producing learning pages.

## 2. Confirmed project direction and evidence

| ID | Decision / observation | Status | Source |
|---|---|---|---|
| D-001 | Create a comprehensive map of chemical engineering education, including applied, practical and conceptual competencies rather than only academic subjects. | Established | S1 |
| D-002 | Address junior through the highest operational and managerial levels, including refinery and petrochemical plant management. | Established | S1 |
| D-003 | Target: `encyclopedia`; depth: `verydeep`; industries: `all`. | Established | S1–S2 |
| D-004 | Produce a development plan suitable for a team developing a dedicated web learning page for each defined title. | Established | S1–S2 |
| D-005 | Continue a detailed, family-by-family curriculum development workflow. | Established | S2–S9 |
| D-006 | A 50-family curriculum is the working structure. | Established by conversation references; inventory incomplete | S4–S9 |
| D-007 | Families 48, 49 and 50 have specified Persian titles, reproduced in section 5. | Explicitly confirmed | S8–S9 |
| D-008 | Some titles in families 32–47 may differ from the previously proposed list; reconciliation is necessary. | Reported concern; not resolved in accessible context | S8–S9 |
| D-009 | Use this shared environment to collaborate with reference to the Prosimergy / Process Synergy project. | Established intent; external project details not available | S10 |
| D-010 | Consolidate project plans into a share-ready Markdown file. | Established | S11 |

## 3. Project objectives and scope

### 3.1 Objectives

- Establish a comprehensive knowledge and competency map for chemical engineering practice.
- Convert the map into a navigable web-based learning encyclopedia.
- Make the material useful at multiple career stages and across disciplines, technologies and industrial sectors.
- Connect theory to engineering calculations, simulation, design, operation, troubleshooting, safety and decision-making.
- Create a repeatable editorial and software production process that can scale to a large number of topics.
- Enable collaborative review, controlled revision and traceability to authoritative sources.

### 3.2 Audience and competency levels (proposed model)

| Level | Learner profile | Expected capability |
|---|---|---|
| L0 | Student / entrant | Understand fundamentals, terminology, units and physical principles. |
| L1 | Junior engineer | Perform bounded calculations, read drawings and follow engineering workflows with supervision. |
| L2 | Practicing engineer | Apply methods independently to normal design, operation and troubleshooting tasks within authorization. |
| L3 | Senior engineer / specialist | Analyze complex cases, evaluate alternatives, review designs and mentor others. |
| L4 | Lead / principal engineer | Integrate disciplines, manage technical uncertainty, set engineering direction and review risk. |
| L5 | Engineering / operations / plant manager | Integrate safety, reliability, economics, people, production and organizational decisions. |
| L6 | Industrial executive / technical authority | Set portfolio strategy, governance, investment priorities and enterprise risk direction. |

Career levels are proposed tagging dimensions, not professional certifications or automatic authorization to perform hazardous work.

### 3.3 Industry coverage (proposed coverage checklist, not recovered family titles)

Oil and gas production; gas processing; LNG; refining; petrochemicals; commodity and specialty chemicals; polymers; fertilizers; water and wastewater; power and utilities; hydrogen; carbon capture and utilization; mining and minerals processing; metals and metallurgy; food and beverages; pharmaceuticals; biotechnology; pulp and paper; cement and building materials; batteries and electrochemical manufacturing; electronics and semiconductor processing; waste management and recycling; marine, offshore and coastal process industries; advanced manufacturing; renewable and emerging technologies.

Apply a common core wherever knowledge transfers across industries. Add industry-specific examples, constraints and overlays without duplicating the core learning content. This checklist is illustrative; an industry register must establish and audit coverage of the stated `all` scope.

### 3.4 Boundaries

The encyclopedia is not a replacement for approved plant procedures, qualified engineering review, operating authorization, regulatory requirements or vendor documentation. No automatic assumption is made about monetization, accreditation, multilingual launch, deployment stack, budget or release date. These remain open decisions.

## 4. Curriculum architecture (proposed)

### 4.1 Hierarchy

```text
Chemical Engineering Encyclopedia
└── Family (50 planned)
    └── Domain / subfamily
        └── Course or learning module
            └── Topic / canonical learning page
                ├── Prerequisites and outcomes
                ├── Concepts and methods
                ├── Examples and practice
                └── References and review metadata
```

A family is an organizational category, not necessarily a linear course. A topic is a canonical learning unit; it may appear in multiple pathways without creating duplicate pages. Treat the distinction between historical “course”, “topic” and “title” as an editorial mapping issue until the source inventory is reviewed.

### 4.2 Identifiers and relationships

- Give each family a stable identifier `F01` through `F50`.
- Give each topic an immutable ID, independent of its editable title or URL slug, for example `FXX-DYY-TZZZ`.
- Store historical labels, aliases and redirects when changing approved titles.
- Use explicit typed links: prerequisite, related topic, next topic, application, equipment, industry, role, assessment and source.
- Flag prerequisite cycles, orphaned topics, near-duplicates, missing outcomes and unsupported claims.
- Maintain family, domain and topic ordering separately from their IDs.

### 4.3 Breadth and depth dimensions

Use tags to connect each topic to career level, industrial sector, engineering discipline, equipment or process, lifecycle stage, learning format and competency outcome. Support conceptual, computational, operational and managerial depth when relevant rather than enforcing the same length on every topic.

Lifecycle tags may include research, feasibility, conceptual design, FEED, detailed engineering, procurement, construction, commissioning, startup, normal operations, maintenance, troubleshooting, shutdown, modification and decommissioning.

## 5. Canonical family register and reconciliation status

Only the final three family titles are explicitly visible in the accessible prior messages. The remaining IDs are deliberately retained as unresolved placeholders rather than replaced with invented titles. Previous conversation references show work progressing through families 17, 27 and the remaining 18 families; this is evidence of activity, not verification of completion or approval.

| ID | Historical family title | Recovery / verification status |
|---|---|---|
| F01 | Not available in current source context | Recover historical title and detailed outline |
| F02 | Not available in current source context | Recover historical title and detailed outline |
| F03 | Not available in current source context | Recover historical title and detailed outline |
| F04 | Not available in current source context | Recover historical title and detailed outline |
| F05 | Not available in current source context | Recover historical title and detailed outline |
| F06 | Not available in current source context | Recover historical title and detailed outline |
| F07 | Not available in current source context | Recover historical title and detailed outline |
| F08 | Not available in current source context | Recover historical title and detailed outline |
| F09 | Not available in current source context | Recover historical title and detailed outline |
| F10 | Not available in current source context | Recover historical title and detailed outline |
| F11 | Not available in current source context | Recover historical title and detailed outline |
| F12 | Not available in current source context | Recover historical title and detailed outline |
| F13 | Not available in current source context | Recover historical title and detailed outline |
| F14 | Not available in current source context | Recover historical title and detailed outline |
| F15 | Not available in current source context | Recover historical title and detailed outline |
| F16 | Not available in current source context | Recover historical title and detailed outline |
| F17 | Not available in current source context | Recover historical title and detailed outline |
| F18 | Not available in current source context | Recover historical title and detailed outline |
| F19 | Not available in current source context | Recover historical title and detailed outline |
| F20 | Not available in current source context | Recover historical title and detailed outline |
| F21 | Not available in current source context | Recover historical title and detailed outline |
| F22 | Not available in current source context | Recover historical title and detailed outline |
| F23 | Not available in current source context | Recover historical title and detailed outline |
| F24 | Not available in current source context | Recover historical title and detailed outline |
| F25 | Not available in current source context | Recover historical title and detailed outline |
| F26 | Not available in current source context | Recover historical title and detailed outline |
| F27 | Not available in current source context | Recover historical title and detailed outline |
| F28 | Not available in current source context | Recover historical title and detailed outline |
| F29 | Not available in current source context | Recover historical title and detailed outline |
| F30 | Not available in current source context | Recover historical title and detailed outline |
| F31 | Not available in current source context | Recover historical title and detailed outline |
| F32 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F33 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F34 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F35 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F36 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F37 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F38 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F39 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F40 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F41 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F42 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F43 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F44 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F45 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F46 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F47 | Not available in current source context | Recover original and developed titles; reconcile reported drift |
| F48 | مهندسی صنایع دریایی، فراساحل و فرایندهای ساحلی — Marine, offshore and coastal process engineering | Persian title explicitly supplied; detailed outline not recovered |
| F49 | مهندسی فناوری‌های نوین تولید و صنایع پیشرفته — Emerging manufacturing technologies and advanced industries engineering | Persian title explicitly supplied; detailed outline not recovered |
| F50 | مدیریت کلان صنایع فرایندی، یکپارچه‌سازی و تعالی عملیاتی — Strategic management of process industries, integration and operational excellence | Persian title explicitly supplied; detailed outline not recovered |

English translations are working translations, not approved historical English titles.

### 5.1 Reconciliation procedure

1. Recover the baseline list of 50 families, especially the list referenced in chat `نقشه دوره‌های مهندسی شیمی (3)`.
2. Recover developed outlines and topic lists from all eight curriculum conversations, preserving original wording, order and source location.
3. Map each developed family to its historical ID and compare it with the baseline title.
4. For F32–F47, explicitly classify each discrepancy as identical, renamed, narrowed, expanded, split, merged, misplaced, duplicated or missing.
5. Resolve changes with the project collaborators. Preserve aliases and source history; do not silently overwrite prior work.
6. Run cross-family gap and duplication checks against the industry, role and lifecycle coverage dimensions.
7. Approve and version the canonical family register before bulk page production. Keep unresolved items visible in a decision log.

Suggested reconciliation columns:

```text
family_id, baseline_title_fa, developed_title_fa, approved_title_fa,
approved_title_en, source_chat, source_message, discrepancy_type,
resolution, decision_owner, review_status, version
```

## 6. Learning page production specification (proposed)

Each approved topic should be represented by one canonical page. The following is a reusable content contract rather than a recovered historical template.

| Section | Purpose |
|---|---|
| Identification | Stable topic ID, family, title, aliases, language, level and status. |
| Overview | What the subject is, why it matters and where it is applied. |
| Outcomes | Observable knowledge or skills learners should demonstrate. |
| Prerequisites | Links to foundational concepts and assumed competencies. |
| Theory | Definitions, principles, assumptions, limitations and governing relationships. |
| Engineering method | Calculations, design reasoning, appropriate workflows and model selection. |
| Worked example | Stated inputs, units, assumptions, calculation, result, interpretation and verification. |
| Industrial application | Relevant process context, equipment, documentation and interfaces. |
| Troubleshooting | Symptoms, mechanisms, possible causes and safe diagnostic principles. |
| Safety and uncertainty | Hazards, limits of applicability, uncertainty, authorization and review boundaries. |
| Practice | Knowledge checks, exercises or decision-based cases with solutions or rubrics. |
| Related topics | Prerequisite, successor and cross-industry links. |
| References | Traceable primary sources, applicable editions and citations. |
| Review metadata | Author, technical reviewer, status, revision history and last review date. |

Not every page needs all sections at equal depth; mark a section as not applicable with justification when appropriate. Use consistent symbols, SI units and explicitly identified alternative unit systems. Provide accessible captions and alt text for technical diagrams. Avoid copying protected standards or course content without appropriate rights.

### 6.1 Proposed Markdown front matter example

```yaml
---
uid: FXX-DYY-TZZZ
family_id: FXX
slug: example-topic
language: en
title: Example topic
status: draft
version: 0.1.0
levels: [L1, L2]
industries: []
lifecycle_stages: []
prerequisites: []
related_topics: []
learning_outcomes: []
source_refs: []
author: null
technical_reviewer: null
last_reviewed: null
---
```

A source record should capture title, author or issuing body, edition/date, DOI or URL when available, access date, location of the supporting passage and reuse restrictions. A safety-critical or standards-dependent topic also needs jurisdiction and applicability information where relevant.

### 6.2 Quality gates

- Structural: mandatory fields and links are valid; identifiers are unique.
- Editorial: clarity, terminology, consistent notation, language quality and accessible structure.
- Technical: equations, dimensional consistency, examples, limitations and interpretations checked by an appropriate reviewer.
- Safety: no uncontrolled operating guidance; high-risk content flagged and reviewed by a suitable specialist.
- Evidence: references support key claims; current edition and applicability verified where needed.
- Product: page renders correctly, equations and diagrams remain usable, search index updated.
- Release: approval recorded and version history retained.

## 7. Web platform development plan (proposed)

### 7.1 Functional scope

| Capability | Initial release | Subsequent expansion |
|---|---|---|
| Curriculum navigation | Family/domain/topic hierarchy | Interactive knowledge graph and cross-industry views |
| Learning pages | Markdown rendering, formulas, diagrams, references | Interactive models, simulators and rich examples |
| Search | Full-text and metadata filters | Semantic search, synonyms and related-topic discovery |
| Career pathways | Curated role and level views | Personalized gap analysis and learning recommendations |
| Assessment | Topic quizzes and worked exercises | Case-based assessments and competency evidence |
| Editorial CMS | Draft, review, publish, archive, roles | Bulk workflows, scheduled review and localization |
| User progress | Optional basic completion tracking | Skills profile, learning analytics and team dashboards |
| Integration | Stable URLs, export and import formats | Prosimergy interfaces after scope confirmation |

No framework, database provider, authentication provider or hosting vendor has been approved in the available context. The platform should be designed around portable content and stable contracts so technology choices can follow product requirements.

### 7.2 Logical architecture

```mermaid
flowchart LR
    A[Historical curriculum sources] --> B[Canonical taxonomy and content repository]
    B --> C[Validation and editorial review]
    C --> D[Published content service]
    D --> E[Web learning portal]
    D --> F[Search index]
    F --> E
    E --> G[Optional learning progress and assessment]
    D -. defined integration contract .-> H[Prosimergy]
```

Recommended separation of concerns: content source and versioning; taxonomy and metadata service; author/reviewer interface; publishing pipeline; public or permissioned learning frontend; search; assessments and progress; observability and administration. Choose integration boundaries only after confirming the reference project's requirements.

### 7.3 Conceptual data model

| Entity | Key relationships / attributes |
|---|---|
| Family | ID, historical and approved names, order, status |
| Domain | Family, parent domain, ordering |
| Topic | Immutable ID, canonical family/domain, slug, status |
| Topic revision | Topic, locale, content, version, approval |
| Topic relation | Source topic, target topic, relationship type |
| Competency | Role/level, measurable outcome, mapped topics |
| Industry / lifecycle | Taxonomy tags and coverage mapping |
| Reference | Edition, citation metadata, provenance and rights |
| Assessment | Topic, item, solution/rubric, version |
| Review | Revision, reviewer role, decision, findings |
| User / progress | Optional permissioned account and learning state |
| Decision / issue | Scope, source, disposition, responsible role |

### 7.4 Nonfunctional requirements

Responsive desktop/mobile reading; accessible navigation and keyboard controls; reliable scientific notation and equations; support for future Persian right-to-left localization; version history; role-based access; backups with tested recovery; secure content rendering and input validation; appropriate protection of learner data; reasonable performance budgets and search relevance evaluation. Target measurable accessibility and performance criteria once product constraints are agreed.

## 8. Workstreams and governance (proposed)

| Workstream | Deliverables | Suggested accountable role |
|---|---|---|
| W1 Historical recovery | Source archive, inventory, provenance map | Curriculum lead |
| W2 Taxonomy | Reconciled 50-family register, IDs, coverage matrix | Curriculum architect |
| W3 Instructional design | Page template, outcomes, assessment policy | Learning design lead |
| W4 Engineering content | Drafts, examples, diagrams, citations | Subject-matter leads |
| W5 Technical quality | Reviews, safety flags, change log | Technical authority / reviewers |
| W6 Product and UX | Requirements, information architecture, prototypes | Product lead |
| W7 Software | Content model, CMS, portal, search, deployment | Engineering lead |
| W8 Integration | Prosimergy scope, interfaces, acceptance criteria | Integration lead |
| W9 Operations | Publication policy, metrics, review cadence | Project coordinator |

Roles are proposed responsibilities, not named staffing assignments. One collaborator may cover several roles. Define approval authority, conflict resolution and escalation before publishing safety-sensitive content.

### 8.1 Editorial workflow

`Proposed → Scoped → Assigned → Drafted → Technical review → Editorial review → Approved → Published → Periodic review → Revised / Archived`

Use rejection or changes-requested transitions back to the appropriate draft stage. Record every material change, particularly corrections to calculations, engineering advice and family mappings. A published page should retain the version reviewed and any applicable references.

### 8.2 Collaboration rules

- Maintain one canonical register and one issue/decision log rather than independent competing lists.
- Assign topic owners and reviewers before production; use a separate reviewer for technical approval where practicable.
- Preserve raw source material and track changes to the shared project baseline.
- Review proposed additions before they become approved requirements.
- Use bounded work packages with saved artifacts at each checkpoint so progress survives chat context limits. Do not rely on an assistant automatically continuing or creating new chats.

## 9. Delivery roadmap (proposed, dependency-based; no dates committed)

| Phase | Deliverables | Exit criteria |
|---|---|---|
| P0 — Recover | Source archive, conversation inventory, original plans | Available sources captured; gaps explicitly recorded |
| P1 — Reconcile | 50-family register, F32–F47 discrepancy resolution, taxonomy | All family IDs mapped and approved; outstanding gaps accepted explicitly |
| P2 — Specify | Page contract, content schema, review policy, product requirements | Pilot scope and acceptance tests approved |
| P3 — Pilot | Representative learning pages and a working portal slice | Technical review passed; navigation, math, search and publication validated |
| P4 — Scale | Prioritized content backlog, production batches, expanded industries | Approved batches published with complete provenance and QA |
| P5 — Integrate | Career pathways, optional progress, Prosimergy integration as agreed | Interface and user workflow acceptance tests passed |
| P6 — Sustain | Maintenance policy, feedback triage, versioning and coverage audits | Owners and review triggers established; metrics monitored |

### 9.1 First implementation backlog

| ID | Task | Depends on | Proposed priority |
|---|---|---|---|
| B-001 | Recover full transcripts and attachments of curriculum chats 1–8 | Source access | Critical |
| B-002 | Recover the Prosimergy / Process Synergy reference project specification | Collaborator access | Critical |
| B-003 | Extract original 50-family list and all developed outlines | B-001 | Critical |
| B-004 | Reconcile F32–F47 and verify F48–F50 outlines | B-003 | Critical |
| B-005 | Approve canonical family register and alias policy | B-004 | Critical |
| B-006 | Define page schema, relationships and acceptance checks | B-005 | High |
| B-007 | Define roles, industry register and competency matrix | B-005 | High |
| B-008 | Agree pilot topics spanning technical, operational and managerial depth | B-006, B-007 | High |
| B-009 | Draft and review pilot content | B-008 | High |
| B-010 | Build pilot content pipeline and web page experience | B-006 | High |
| B-011 | Test pilot usability, accessibility and technical accuracy | B-009, B-010 | High |
| B-012 | Define production batches, capacity and estimates | B-011 | High |
| B-013 | Confirm Prosimergy integration boundary and implement agreed interfaces | B-002, B-010 | Pending scope |

### 9.2 Definition of done for a learning page

A page has an approved topic ID and title, mapped outcomes and prerequisites, appropriate technical depth, validated calculations where relevant, traceable sources, documented safety limitations, accessible assets, a recorded technical and editorial approval, a valid published URL and a stored revision. Exceptions must be explicitly justified and approved.

## 10. Measurement and release readiness (proposed)

Track denominators from the canonical inventory, not estimates from the number of chats or repeated continuation requests. Suggested measures:

- Family reconciliation rate = approved family IDs / 50.
- Topic publication coverage = published approved topics / approved topics in release scope.
- Technical approval rate = technically approved revisions / revisions submitted for technical review in the period.
- Reference completeness = approved pages meeting reference rules / approved pages requiring references.
- Link integrity = valid internal links / internal links tested.
- Industry, role and lifecycle coverage = approved mapped competencies or topics against each agreed coverage register.
- Defect backlog, severity and aging; time from draft to approval; overdue reviews.
- Optional learner metrics: completion, assessment performance, search success and qualitative feedback, with appropriate privacy safeguards.

No historical KPI, completion percentage, total number of topics or delivery velocity has been verified. Targets should be set after the baseline inventory and pilot are measured.

## 11. Proposed repository structure

```text
chemical-engineering-courses/
├── README.md
├── docs/
│   ├── master-plan.md
│   ├── decisions.md
│   ├── source-register.md
│   ├── curriculum-reconciliation.md
│   ├── content-standard.md
│   ├── product-requirements.md
│   └── integration-prosimergy.md
├── taxonomy/
│   ├── families.yaml
│   ├── industries.yaml
│   ├── competencies.yaml
│   └── relations.yaml
├── content/
│   ├── F01/
│   ├── ...
│   └── F50/
├── templates/
│   └── topic.md
├── assets/
├── validation/
└── app/
```

This is a suggested future organization; the current deliverable is a single standalone Markdown document, not a created repository. Preserve original language in the source archive and keep approved translations linked to the same topic IDs.

## 12. Risks and mitigation

| Risk | Consequence | Mitigation |
|---|---|---|
| Incomplete historical context | Lost or overwritten curriculum work | Obtain full transcripts and attachments; preserve raw originals |
| Family title drift in F32–F47 | Taxonomy inconsistency and duplicate/missing topics | Explicit baseline-to-developed mapping and approval |
| Encyclopedia scope expansion | Unbounded backlog | Keep complete target scope but release in measurable increments |
| Variable content accuracy | Unsafe or misleading learning material | Qualified review, evidence, unit checks and safety gates |
| Standards and technology changes | Obsolete guidance | Edition tracking and risk-based maintenance |
| Duplicate content | Conflicting instructions and wasted effort | Canonical topics, aliases, relation graph and duplicate review |
| Tool or chat context limits | Interrupted production | Versioned files, bounded batches, source tracking |
| Undefined Prosimergy relationship | Rework or conflicting architecture | Recover reference project and agree integration contract |
| Copyright and localization errors | Legal and educational issues | Source/rights tracking, translation review and attribution |
| Unapproved staffing or dates | Unrealistic commitments | Estimate after inventory and pilot; assign owners explicitly |

## 13. Open decisions

| Decision | Current status |
|---|---|
| Canonical names and outlines for F01–F47 | Missing from accessible context; recover before approval |
| Which F32–F47 changes were intentional? | Unresolved |
| Are all 50 family outlines actually completed? | Not verifiable from continuation messages alone |
| Original development plan and any produced Word/PDF documents | Requested historically; no artifact available to verify |
| Prosimergy project name, existing architecture and intended integration | Reference requested; source project not accessible in this context |
| Primary learner language and localization strategy | Not specified; English used for this shareable document |
| Public vs private access, business model and accreditation | Not specified |
| Technology stack, hosting and ownership | Not specified |
| Team members, approval authority, schedule and budget | Not specified |
| Pilot scope, review standards and production capacity | Proposed above; approval required |

## 14. Source register and provenance

The accessible project context contains user-message excerpts and conversation titles, not the full prior assistant-generated curriculum. These references are descriptive identifiers for reconciliation, not fabricated hyperlinks.

| Source ID | Conversation / source | Date | Evidence visible |
|---|---|---|---|
| S1 | نقشه دوره‌های مهندسی شیمی | 2026-12-30 | Initial comprehensive practical curriculum request; encyclopedia/verydeep/all scope; development plan for web pages |
| S2 | نقشه دوره‌های مهندسی شیمی (2) | 2026-12-31 | Reiterated scope and development-plan request; continuation workflow |
| S3 | نقشه دوره‌های مهندسی شیمی (3) | 2026-12-31 | Continued family development; references to families 17, 27 and 18 remaining |
| S4 | نقشه دوره‌های مهندسی شیمی (4) | 2026-12-31 | Continued development from family 17 and 27; remaining-family workflow |
| S5 | نقشه دوره‌های مهندسی شیمی (5) | 2026-12-31 | Continued development from family 27; request to continue remaining 18 |
| S6 | نقشه دوره‌های مهندسی شیمی (6) | 2026-12-31 | Repeated continuation of remaining family work |
| S7 | Additional continuation messages in curriculum conversations | 2026-12-31 | Work requested; no full outputs visible |
| S8 | نقشه دوره‌های مهندسی شیمی (7) | 2026-12-31 | F48–F50 titles explicitly supplied; concern about F32–F47 title drift |
| S9 | نقشه دوره‌های مهندسی شیمی (8) | 2026-12-31 | Same F48–F50 titles and discrepancy concern reiterated; further continuation requested |
| S10 | Casual greeting / shared project audit | 2026-12-31 | Shared collaboration and Prosimergy / Process Synergy reference request |
| S11 | Current consolidation request | 2026-12-31 | Gather all project plans into a share-ready Markdown file |

No external technical research was undertaken for this consolidation because its purpose is to capture project plans, not to create or validate engineering course content. The complete historical assistant responses, original family list, topic inventories, detailed family plans and external reference-project specification were not accessible. Uploaded-file search returned no matching source material. This document must therefore not be described as a complete historical archive.

## 15. Review and next handoff

1. Share this working master plan with the project collaborators.
2. Supply the exported historical chats and original plan documents, plus the relevant Prosimergy specification.
3. Replace unresolved family-register entries with the verified source titles and outlines; retain all existing provenance.
4. Review and approve the proposed content, product and delivery plans, recording decisions rather than silently accepting assumptions.
5. Release version 1.0 of the reconciled master plan and begin the approved pilot.

## 16. Revision history

| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-31 | Consolidated accessible project decisions; preserved confirmed F48–F50 names; documented source gaps and proposed execution plan. |

---

**End of working master plan.**
