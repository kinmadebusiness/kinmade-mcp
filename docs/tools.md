# Tools reference

All tools are read-only and idempotent. Limits are per call.

## `check_email`
- **Input**: `email` (string).
- **Output**: `email`, `syntaxValid`, `domain`, `domainExists`, `hasMx`, `mxHosts`, `usesImplicitMx`, `hasSpf`, `isDisposable`, `isRoleAccount`, `isFreeProvider`, `typoSuggestion`, `verdict`, `reasons`.
- **`verdict`**: `deliverable_domain` | `risky` | `undeliverable` | `unknown` | `invalid`.
- Uses syntax rules and public DNS only. It does **not** open an SMTP connection and cannot tell whether a given mailbox exists.

## `check_emails`
- **Input**: `emails` (array of strings, max 100, duplicates removed).
- **Output**: `total`, `byVerdict` (count per verdict), `results` (one `check_email` result each).

## `check_domain`
- **Input**: `domain` (string; subdomains are reduced to the registrable domain).
- **Output**: availability (registered / available), registrar, registration / expiry / update dates, status codes, nameservers, DNSSEC – from the official RDAP registries (IANA bootstrap). TLDs without an RDAP service return `unsupported_tld`. Registrant and contact data is never returned.

## `check_domains`
- **Input**: `domains` (array, max 20). Registries are queried politely, about one second apart.
- **Output**: `total`, `results`.

## `website_health`
- **Input**: `url` (one public page).
- **Output**: HTTP status, redirect chain, TLS certificate expiry, security headers, robots.txt and sitemap presence, basic SEO metadata (title, description, canonical, headings…), list of issues and a score out of 100.
- Only the given URL, `/robots.txt` and the sitemap are fetched. Private and internal addresses are refused.

## `search_jobs`
- **Input**:
  - `sources`: up to 10 items like `{"ats": "greenhouse", "company": "datadog"}`. `ats` is one of `ashby`, `lever`, `lever-eu`, `greenhouse`, `smartrecruiters`, `personio`, `recruitee`; `company` is the board slug found in the company's careers URL.
  - `keywords` (optional): keep jobs whose title, description or department contains any keyword.
  - `countries` (optional): ISO codes, e.g. `["FR","DE"]`.
  - `remote_only` (optional, default `false`), `max_results` (1–200, default 50), `include_description` (default `false`; descriptions are cut to 600 characters otherwise).
- **Output**: `count`, `sourcesQueried`, `errors`, `jobs` (normalized: company, title, location, country, remote, department, employment type, publication date, job URL, apply URL, salary when published).



























