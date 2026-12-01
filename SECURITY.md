# Security Policy

## Supported versions

Only the live site (https://toolhatch.net) and the `main` branch receive security fixes.

## Reporting a vulnerability

Please do not open a public issue.

Use GitHub's private reporting: **Security → Report a vulnerability** on this repository. Include:

- the page or file affected,
- steps to reproduce or a proof of concept,
- the impact you expect.

We aim to reply within 3 working days and to ship a fix for confirmed high-severity issues within 14 days. We will credit you in the release notes unless you prefer otherwise.

## What is in scope

- Cross-site scripting or HTML injection in any tool or page.
- Ways to make a tool send user data to a server.
- Content Security Policy bypasses.
- Vulnerable dependencies that affect the live site.

## Out of scope

- Reports from automated scanners without a working proof of concept.
- Missing headers that do not lead to a real attack.
- Denial of service by sending very large input to your own browser.
