# Security Baseline

This repository must never contain production passwords, API keys, private keys, membership exports or other sensitive personal data.

1. Keep the repository private.
2. Store secrets only in approved secret/environment management.
3. Require MFA for internal users and stronger phishing-resistant methods for privileged accounts where supported.
4. Apply least-privilege access and explicit role/scope checks.
5. Log privileged administrative actions without logging secret values.
6. Encrypt transport and protected storage.
7. Review dependencies and generated code before production release.
8. Perform an independent security review and penetration test before processing real membership data.

Election and membership functions must be isolated by authorization scope and data minimization.
