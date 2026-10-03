# HDS Digital Platform — Architecture

## Product boundaries

- **Public Web** — official public information, documents, news and regional pages.
- **HDS Online** — authenticated internal workspace.
- **Membership CRM** — membership applications, organizational structure and lifecycle.
- **GIS & Analytics** — geographic and aggregate analytical services.
- **HDS Academy** — learning management.
- **Election Module** — isolated election-related operational contour.

## Initial technical direction

- Web: Next.js + React + TypeScript.
- Data: PostgreSQL; PostGIS when GIS work begins.
- Authentication: external standards-based identity provider; MFA required for internal access.
- Files: S3-compatible object storage.
- Architecture: modular boundaries first; avoid premature microservices.
- Security: least privilege, auditability, privacy by design, no secrets in Git.

## Delivery rule

The main branch is stable. Development work is prepared on branches and merged through pull requests after review.
