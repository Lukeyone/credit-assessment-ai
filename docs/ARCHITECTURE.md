# Architecture

## Purpose of this document

This repository is a sanitised public portfolio demonstration associated with broader credit-assessment engineering completed in a separate confidential client repository.

This document distinguishes:

1. the architecture actually implemented in this public codebase;
2. the broader engineering patterns represented by the private implementation;
3. a safe future public reference architecture that can demonstrate production-grade workflow behaviour without exposing client material.

## 1. Current public demonstration

The public application runs entirely in the browser:

```text
React user interface
        ↓
Local form state
        ↓
File metadata only
        ↓
Pure TypeScript assessment engine
        ↓
Explainable result view
```

No network request is required for the assessment workflow.

### Public guarantees

- No external credentials are required.
- No database or object storage is contacted.
- Selected document contents are not read.
- Applicant values remain in the current browser tab.
- Calculations and thresholds are inspectable.
- The output is guidance for human review, not a credit decision.

## 2. Confidential implementation context

The separate private client implementation included a broader bounded workflow across document, completeness, serviceability, lender-policy, risk and human-review stages.

Relevant engineering patterns included:

```text
User interface
      ↓
Authenticated workflow boundary
      ↓
Typed shared state and stage controller
      ├── document stage
      ├── completeness stage
      ├── deterministic serviceability stage
      ├── evidence-grounded policy stage
      ├── risk review stage
      └── mandatory human review stage
      ↓
Auditable output and reviewer action
```

The private implementation also included explicit handoffs, retries, timeouts, stopping conditions, resumability, evidence citations, deterministic controls and failure-oriented testing.

This diagram communicates the type of work completed. It does not disclose client-owned source code, service identifiers, policies, prompts, schemas or deployment configuration.

## 3. Security boundary

The browser application is untrusted and contains no privileged configuration. Any future integration with AI models, storage or customer systems must be placed behind a trusted server-side boundary.

```text
Browser
  └── public application configuration only

Trusted backend
  ├── authentication and authorisation
  ├── request validation
  ├── document validation and malware scanning
  ├── encrypted object storage
  ├── durable workflow orchestration
  ├── audit logging
  ├── model-provider calls
  ├── database access
  └── secrets supplied by managed secret storage
```

## 4. Production principles

1. Never place privileged credentials in browser-delivered code.
2. Use short-lived, scoped authorisation for document upload and download.
3. Separate personally identifiable information from derived assessment data.
4. Encrypt data in transit and at rest.
5. Define retention and deletion policies before accepting documents.
6. Require authenticated human review for consequential decisions.
7. Record model version, input provenance, policy version and reviewer actions.
8. Keep calculations, permissions and workflow transitions deterministic where possible.
9. Make model-supported outputs evidence-linked and explicitly bounded.
10. Test security, fairness, explainability and operational failure modes.
11. Design every retryable operation to be idempotent.
12. Preserve a complete event trail without storing unnecessary sensitive content.

## 5. Demonstration logic

The local engine uses transparent calculations rather than a hidden model. This makes every signal inspectable and prevents the portfolio demonstration from being mistaken for a validated production credit model.

The public implementation currently demonstrates:

- category inference from synthetic filenames;
- evidence-category coverage;
- debt-to-income calculation;
- estimated monthly commitments;
- requested-loan-to-income context;
- deterministic review indicators;
- positive signals and human-review guidance.

## 6. Recommended public upgrade: durable assessment jobs

The strongest next step is a separate, synthetic reference architecture for long-running assessment jobs.

```text
React or Next.js client
        ↓
FastAPI job API
        ↓
PostgreSQL job and event store
        ↓
Queue
        ↓
Background worker
        ↓
Synthetic stage adapters
        ↓
WebSocket or Server-Sent Events progress stream
```

### Required behaviours

- `POST /jobs` validates input and returns a job ID immediately.
- The request is idempotent when supplied the same idempotency key.
- A worker claims the job through an atomic state transition.
- Each stage records start, completion, failure and retry events.
- The client can reconnect and reconstruct progress from persisted events.
- A cancellation request is durable and respected at safe checkpoints.
- Retryable failures use bounded exponential backoff.
- Non-retryable failures end in a clear terminal state.
- Interrupted workers do not permanently strand jobs.
- Synthetic failure modes can be deliberately triggered for testing.

### Suggested job state machine

```text
queued
  ↓
running
  ├── cancelled
  ├── failed
  └── completed

running stages:
intake → completeness → serviceability → policy → risk → review-package
```

This upgrade would demonstrate the operational patterns relevant to agentic systems while keeping the public repository independent of confidential client infrastructure.
