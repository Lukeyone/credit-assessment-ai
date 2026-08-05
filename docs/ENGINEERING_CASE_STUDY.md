# Engineering Case Study

## Project summary

This case study describes the engineering work represented by the Credit Assessment AI portfolio demonstration while preserving the confidentiality of the separate client repository in which the broader implementation was completed.

The goal was to transform a slow, manually assembled credit-review process into a structured, evidence-oriented workflow that reduced preparation effort while preserving human control over consequential decisions.

## Candidate contribution

Lachlan McDonald worked across product discovery, workflow design, full-stack implementation, AI integration, deterministic validation, testing, documentation and review-driven improvement.

The work involved translating an ambiguous operational process into explicit stages, typed data structures, validation rules, evidence requirements, failure behaviour and human-review boundaries.

## Business problem

The original review process required a person to gather applicant information, inspect supporting material, calculate serviceability-related values, compare evidence against policy considerations and assemble a review package.

Key problems included:

- inconsistent inputs and document sets;
- repeated manual calculations;
- difficulty tracing conclusions back to evidence;
- hidden assumptions across review steps;
- risk of treating probabilistic AI output as authoritative;
- poor recovery when a provider or workflow stage failed;
- excessive preparation time before a qualified human could review the case.

The implemented workflow reduced typical preparation time from approximately **60 minutes to 15 minutes** while retaining mandatory human review.

## Delivery approach

### 1. Decompose the decision process

The workflow was separated into bounded stages:

1. document intake;
2. completeness checking;
3. deterministic serviceability calculations;
4. lender-policy evidence retrieval;
5. risk-oriented review;
6. review-package assembly;
7. authenticated human decision.

This prevented one model call or component from controlling the entire process.

### 2. Separate deterministic and probabilistic work

Deterministic code remained responsible for:

- financial calculations;
- required-field validation;
- permissions;
- workflow transitions;
- stopping conditions;
- approval boundaries.

AI-assisted stages were limited to tasks such as extraction, summarisation, evidence matching and anomaly-oriented review. Their outputs were structured, validated and presented as decision support.

### 3. Ground policy analysis

Policy-related output was designed around versioned retrieval and evidence citations rather than unsupported free-form generation.

The reviewer could distinguish:

- source evidence;
- derived calculations;
- model-supported observations;
- unresolved uncertainty;
- the final human action.

### 4. Make workflow state explicit

The implementation used typed contracts and shared state to define what each stage received, produced and was permitted to change.

The workflow included:

- explicit handoffs;
- bounded retries;
- timeouts;
- stopping conditions;
- resumable execution;
- auditable traces;
- clear terminal outcomes.

### 5. Test failure behaviour

Testing covered more than the successful path. Scenarios included:

- complete applications;
- missing documents;
- contradictory information;
- adversarial or malformed input;
- provider failure;
- partial stage completion;
- validation failure;
- attempts to bypass human control.

## Confidentiality boundary

The broader implementation and its review history are client-confidential and remain in a separate private repository.

This public repository does not include:

- client source code;
- real applicants or documents;
- lender policy content;
- production prompts or retrieval corpora;
- database identifiers;
- credentials;
- private deployment configuration;
- internal review discussions.

Instead, the public project independently demonstrates selected ideas through local TypeScript calculations, synthetic inputs and inspectable rules.

## Why the public version is deliberately simpler

A public portfolio should be runnable without requesting access to private infrastructure and safe to inspect without exposing customer data or secrets.

The browser-only version therefore demonstrates:

- a complete user flow;
- transparent calculations;
- local document metadata handling;
- evidence coverage;
- explainable indicators;
- responsible-use boundaries;
- automated public quality checks.

Its simplicity is an intentional security and communication decision, not a representation of the full private system's scope.

## Engineering decisions and trade-offs

| Decision | Benefit | Trade-off |
|---|---|---|
| Browser-only public demonstration | No credentials, data exposure or setup barrier | Does not publicly demonstrate persistence or orchestration |
| Deterministic public assessment engine | Fully inspectable and testable | Not a validated credit model |
| Human-review recommendation | Preserves decision accountability | Does not automate the final decision |
| Synthetic filenames and values | Safe for public use | Cannot demonstrate real document extraction |
| Separate confidential implementation | Protects client IP and data | Reviewers cannot inspect the private source code |
| Explicit written scope boundary | Prevents misleading claims | Requires reviewers to distinguish demonstrated code from described experience |

## Evidence available in this repository

A reviewer can inspect:

- the React and TypeScript implementation;
- the deterministic assessment engine;
- unit tests for core calculations and edge cases;
- GitHub Actions quality checks;
- architecture and security documentation;
- responsible-use safeguards;
- the documented boundary between public and confidential work.

## Recommended next public milestone

The next portfolio increment should demonstrate durable long-running job execution using synthetic stages rather than reproduce confidential client functionality.

The target should include:

- a FastAPI job API;
- PostgreSQL job and event persistence;
- a queue and background worker;
- live progress updates;
- retries and idempotency;
- cancellation and resumability;
- deterministic failure injection;
- integration tests and CI.

That extension would prove production workflow engineering relevant to agentic AI systems while keeping all customer-specific material private.

## Interview discussion prompts

This project supports detailed discussion of:

- where AI should and should not be used in consequential workflows;
- how to make long-running tasks resumable and auditable;
- how to test probabilistic components;
- how to preserve evidence provenance;
- how to design human-in-the-loop controls;
- how to handle contradictory documents and provider failures;
- how to communicate confidential work truthfully through a public portfolio.
