# FAYVION AI — Domain Email Directory (`fayvionai.com`)

A simple reference list of custom `@fayvionai.com` email addresses to create in **Cloudflare Email Routing** (free forwarding to `rjaahmad60@gmail.com`) or **Zoho Mail / Google Workspace** later.

---

## 1. Core Company & Team Emails

| Email Address | Used For | Purpose |
| :--- | :--- | :--- |
| `hello@fayvionai.com` | Main website & public contact | Primary public email on `fayvionai.com`, footer, social bios, and general client inquiries |
| `founder@fayvionai.com` | Founder / leadership outreach | Direct client proposals, investor/partner outreach, and business account sign-ins |
| `team@fayvionai.com` | Internal & agency operations | Shared team inbox, collaborator sign-ups, and general project coordination |
| `sales@fayvionai.com` | Lead follow-ups & demos | Outbound cold/warm outreach, booking discovery calls, and closing B2B deals |
| `support@fayvionai.com` | Client & user helpdesk | Bug reports, onboarding help, and post-launch support tickets |
| `billing@fayvionai.com` | Invoices & payments | Sending client invoices, payment receipts, tax/GST records, and SaaS billing alerts |
| `noreply@fayvionai.com` | Automated system emails | Automated notifications, password resets, and onboarding emails (when custom SMTP/Resend is enabled) |

---

## 2. Product / Subdomain Emails

| Email Address | Product / Subdomain | Purpose |
| :--- | :--- | :--- |
| `swaaddesk@fayvionai.com` | `swaaddesk.fayvionai.com` | **SwaadDesk** restaurant pilot onboarding, demo requests, and restaurant client support |
| `estateiq@fayvionai.com` | `estateiq.fayvionai.com` | Real estate broker inquiries, product demos, and EstateIQ support |
| `jobpilot@fayvionai.com` | `jobpilot.fayvionai.com` | JobPilot user support, student feedback, and account notifications |
| `omnicast@fayvionai.com` | `omnicast.fayvionai.com` | Omnicast AI product demos, partnerships, and support |

---

## Recommended Starting Setup (₹0)

1. In **Cloudflare → `fayvionai.com` → Email → Email Routing**, create **`hello@fayvionai.com`**, **`founder@fayvionai.com`**, **`support@fayvionai.com`**, and **`swaaddesk@fayvionai.com`** first, all forwarding to `rjaahmad60@gmail.com`.
2. Add the remaining product/role emails (`team@`, `estateiq@`, `jobpilot@`, `omnicast@`, `billing@`, `sales@`) only when you launch each product live.
