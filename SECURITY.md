# Security Policy

## Credential-free public repository

This public portfolio repository is intentionally self-contained and does not require external service credentials.

It is a sanitised demonstration associated with broader work completed in a separate confidential client repository. The public repository must not contain client-owned code, customer information, lender policy material, private architecture identifiers, production configuration or implementation history from that environment.

Do not commit:

- environment files such as `.env` or `.env.local`;
- API tokens or provider credentials;
- database passwords or connection strings;
- Supabase service-role values or private project identifiers;
- private certificates or signing material;
- service-account JSON files;
- real customer, applicant or financial documents;
- confidential lender rules, prompts, retrieval documents or evaluation data;
- client-owned source code or internal review material.

## Local file handling

The demonstration reads only browser-provided file metadata such as filename, file type and size. It does not read document contents, upload files or transmit applicant information.

Use synthetic filenames and synthetic financial values only.

## Adding external services

Any future public reference architecture must keep privileged values behind a trusted server boundary or managed secret store. Browser-delivered configuration must never contain privileged credentials.

A future backend demonstration should use synthetic data, isolated developer-owned infrastructure and independently created configuration. It must not connect to a client environment or reproduce confidential policy content.

## Security checks before publishing

Review staged changes:

```bash
git status
git diff --cached
```

Also:

1. run the repository type check, unit tests and build;
2. scan for accidental secrets with a dedicated scanner;
3. inspect generated artefacts for embedded values;
4. confirm that test data is synthetic;
5. verify that no private repository URLs, identifiers or copied internal discussions are present.

## Reporting a security issue

Report suspected credential exposure or confidential-data leakage privately to `lachlanmcdonald2000@gmail.com`.

Do not publish active credentials, private applicant information, confidential client material or exploitable security details in a public GitHub issue.
