# Security Policy

## Reporting a vulnerability

If you discover a security vulnerability in this project, please **do not** open a public GitHub issue. Instead, report it responsibly:

1. Email the maintainers at the address listed in the repository contact information, or
2. Open a [GitHub Security Advisory](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/creating-a-repository-security-advisory) on this repository (preferred)

Please include:
- A description of the vulnerability
- Steps to reproduce
- The potential impact
- Any suggested remediation

## Scope

The following are in scope for security reports:

- Authentication and session management issues
- Row-level security policy bypasses (Supabase)
- Data exposure between users
- Injection vulnerabilities (SQL, XSS, etc.)
- Insecure direct object references
- Sensitive data leakage in API responses

The following are **out of scope**:

- Vulnerabilities in third-party dependencies (report those upstream)
- Issues requiring physical access to a device
- Social engineering attacks

## Response expectations

- We will acknowledge your report within **48 hours**
- We will triage and assess the issue within **5 business days**
- We will keep you updated on remediation progress
- We will credit you in the release notes (unless you prefer to remain anonymous)

## Supported versions

| Version | Supported |
|---|---|
| Latest (`main`) | ✅ |
| Older releases | ❌ |
