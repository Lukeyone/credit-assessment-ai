<div align="center">

# Credit Assessment AI

### A privacy-first public demonstration of an explainable credit-review workflow

[![Build and test](https://github.com/Lukeyone/credit-assessment-ai/actions/workflows/build.yml/badge.svg)](https://github.com/Lukeyone/credit-assessment-ai/actions/workflows/build.yml)

A credential-free React and TypeScript application demonstrating document intake,
serviceability calculations, evidence coverage, explainable review indicators and
human-controlled decision support.

`React` · `TypeScript` · `Vite` · `Vitest` · `GitHub Actions` · `Privacy by Design`

</div>

---

## Portfolio context

This repository is a **sanitised, recruiter-safe public demonstration** derived from broader credit-assessment engineering completed for a private client implementation.

The completed client work lives in a separate confidential repository and cannot be published. This public version was intentionally reconstructed to communicate selected product and engineering decisions without exposing:

- client-owned source code;
- customer or applicant data;
- lender policies or proprietary rules;
- production service identifiers;
- credentials, secrets or storage configuration;
- private review discussions, implementation history or commercial details.

The public repository is therefore **not the full client system** and should not be interpreted as evidence that the private implementation stopped at this simplified stage.

## Private implementation experience represented

The confidential client implementation included materially broader work than the browser-only demonstration in this repository, including:

- a bounded, stateful workflow spanning document, completeness, serviceability, lender-policy, risk and human-review stages;
- React and TypeScript interfaces with Supabase/PostgreSQL, server-side functions and model-provider integration;
- typed contracts and shared workflow state;
- explicit stage handoffs, retries, timeouts, stopping conditions and resumable execution;
- auditable traces and evidence-linked outputs;
- versioned retrieval-augmented policy analysis with citations;
- deterministic financial calculations, validation, permissions and workflow transitions;
- mandatory human control over consequential credit decisions;
- testing across complete, incomplete, contradictory, adversarial and provider-failure scenarios;
- documented architecture, security boundaries, evaluation evidence and known limitations.

These points describe engineering completed in the private client repository. They are included here as project context, **not as a claim that every capability is implemented in this public codebase**.

## What this public repository demonstrates

The public application runs entirely in the browser and provides an inspectable workflow for:

- applicant and loan data entry;
- local document selection and categorisation;
- document-completeness checks;
- debt-to-income and monthly-commitment calculations;
- loan-to-income context;
- transparent risk indicators and positive signals;
- a structured recommendation for human review;
- privacy and responsible-use safeguards.

The assessment engine is deliberately deterministic. Reviewers can inspect the calculations and thresholds directly rather than relying on an opaque model or unavailable external service.

## Public demonstration architecture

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

No network request is required for the assessment workflow. Selected files are not uploaded and their contents are not read.

For the broader private-system context and the boundary between public and confidential work, see:

- [Architecture and production principles](docs/ARCHITECTURE.md)
- [Engineering case study](docs/ENGINEERING_CASE_STUDY.md)
- [Security policy](SECURITY.md)

## Public versus private scope

| Area | Public repository | Confidential client implementation |
|---|---|---|
| User interface | React/TypeScript demonstration | Broader operational workflow |
| Assessment logic | Transparent local rules | Deterministic rules plus bounded AI-assisted stages |
| Documents | Filename, size, type and selected category only | Controlled document-processing workflow |
| Data persistence | None | Private database-backed implementation |
| AI providers | None | Server-side model integration |
| Policy grounding | Not included | Versioned retrieval with evidence citations |
| Workflow execution | Single browser session | Typed state, stage handoffs, retries, timeouts and resumability |
| Decision authority | Human-review guidance only | Human-controlled; no autonomous approval or rejection |
| Test evidence | Public unit tests and CI | Broader scenario, failure and governance testing |

## Assessment signals

| Signal | Purpose |
|---|---|
| Debt-to-income ratio | Compares existing debt with annual income |
| Monthly commitment ratio | Estimates the share of monthly income committed to debt servicing and living costs |
| Loan-to-income ratio | Provides context for the requested amount |
| Document completeness | Checks coverage across core evidence categories |
| Review indicators | Explains which factors increased review risk |
| Positive signals | Explains which factors supported a lower-risk review package |

The output is designed as **decision support**, not an automated credit decision.

## Quality checks

The repository includes automated checks for the deterministic assessment engine and a GitHub Actions workflow.

```bash
npm run check   # TypeScript validation
npm test        # Unit tests
npm run build   # Production build
```

Tests cover filename categorisation, formatting utilities, low-risk and high-risk synthetic cases, missing-evidence behaviour and duplicate-category handling.

## Project structure

```text
credit-assessment-ai/
├── .github/
│   └── workflows/
│       └── build.yml
├── docs/
│   ├── ARCHITECTURE.md
│   └── ENGINEERING_CASE_STUDY.md
├── src/
│   ├── App.tsx
│   ├── assessment.test.ts
│   ├── assessment.ts
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── SECURITY.md
├── package.json
└── vite.config.ts
```

## Local setup

```bash
git clone https://github.com/Lukeyone/credit-assessment-ai.git
cd credit-assessment-ai
npm install
npm test
npm run dev
```

No environment file, database or external account is required.

## Responsible use

This project is an educational and portfolio demonstration. It must not be used to approve, decline, price or otherwise determine a real person's access to credit.

A real deployment would require independently validated risk logic, legal and regulatory review, identity and access controls, secure document handling, retention and deletion policies, auditability, bias and fairness testing, monitoring, incident response and qualified human oversight.

## Next public engineering milestone

The most valuable extension is not another generic chatbot. It is a **durable assessment-job reference architecture** that demonstrates how a long-running workflow behaves under real operational conditions:

- immediate job creation with a persistent job identifier;
- queued background execution;
- explicit stages and state transitions;
- live progress events;
- safe retries and idempotency;
- cancellation and timeout handling;
- resumability after refresh or worker interruption;
- persisted audit events;
- synthetic failure injection;
- automated integration tests.

This would remain synthetic and credential-safe while demonstrating the production patterns used by modern agentic and workflow systems.

## Author

**Lachlan McDonald**  
Applied AI Engineer · Full-Stack Software Engineer

[LinkedIn](https://www.linkedin.com/in/lachlanmcdonaldtech) · [Portfolio](https://lukeyone.github.io/) · [Email](mailto:lachlanmcdonald2000@gmail.com)
