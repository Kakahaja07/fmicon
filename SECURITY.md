# Security Policy

## Supported Versions

Security fixes are provided for the latest published minor/patch release of each `fmicon` package (`fmicon`, `@fmicon/react`, `@fmicon/vue`, `@fmicon/svelte`, `@fmicon/react-native`, `@fmicon/svg`, `@fmicon/mcp`) and the `main` branch of the website.

| Version | Supported |
| --- | --- |
| Latest release (`0.x`) | :white_check_mark: |
| Older releases | :x: |

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for suspected security vulnerabilities (such as SVG sanitization / XSS issues, build pipeline supply-chain issues, or MCP server vulnerabilities).

Instead, report vulnerabilities privately through [GitHub Private Vulnerability Reporting](https://github.com/Kakahaja07/fmicon/security/advisories/new). *(Maintainers: add a dedicated security email here if preferred.)*

When reporting, please include:

- The affected package or website route and version
- Steps to reproduce or a minimal proof of concept
- Expected vs. actual impact

## Response & Disclosure Process

- **Acknowledgement:** We aim to acknowledge new reports within **3 business days**.
- **Assessment & Fix:** We will investigate, confirm the impact, and prepare a fix in a private advisory branch.
- **Disclosure:** Once a patched release is published, we will coordinate public disclosure and credit the reporter unless anonymity is requested.
