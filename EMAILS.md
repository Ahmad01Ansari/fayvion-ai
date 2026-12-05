# FAYVION AI — Domain Email Directory & Setup SOP (`fayvionai.com`)

Reference directory and repeatable setup guide for all `@fayvionai.com` addresses.

- **Receive:** Handled by **Cloudflare Email Routing** → forwards to `rjaahmad60@gmail.com`.
- **Send:** Handled by **Resend SMTP** (`fayvionai.com` verified) via **Gmail "Send mail as"** and/or the Next.js app.

---

## 1. Core Company & Team Emails

| Email Address | Add in Gmail "Send mail as"? | Purpose |
| :--- | :--- | :--- |
| `hello@fayvionai.com` | **Yes (Now)** | Main website contact, footer, social bios, and general client replies |
| `sales@fayvionai.com` | **Yes (Now)** | Outbound cold outreach, booking discovery calls, and closing B2B deals |
| `founder@fayvionai.com` | **Yes (Now)** | Direct founder proposals, investor/partner outreach, and business sign-ins |
| `support@fayvionai.com` | **Yes (Now)** | Client & user helpdesk, bug reports, and post-launch support |
| `team@fayvionai.com` | Optional (Later) | Shared team inbox and collaborator coordination |
| `billing@fayvionai.com` | Optional (Later) | Client invoices, payment receipts, and GST/billing records |
| `noreply@fayvionai.com` | **No (System Only)** | Automated app notifications, onboarding emails, and password resets via Resend API |

---

## 2. Product / Subdomain Emails

| Email Address | Product / Subdomain | Add in Gmail "Send mail as"? | Purpose |
| :--- | :--- | :--- | :--- |
| `swaaddesk@fayvionai.com` | `swaaddesk.fayvionai.com` | **Yes (Now)** | **SwaadDesk** restaurant pilot onboarding, demos, and support |
| `estateiq@fayvionai.com` | `estateiq.fayvionai.com` | When launched | Real estate broker inquiries, demos, and EstateIQ support |
| `jobpilot@fayvionai.com` | `jobpilot.fayvionai.com` | When launched | JobPilot user support, student feedback, and notifications |
| `omnicast@fayvionai.com` | `omnicast.fayvionai.com` | When launched | Omnicast AI product demos, partnerships, and support |

---

## 3. Repeatable 2-Minute SOP: Adding Any New Email in the Future

Whenever you launch a new product or want a new `@fayvionai.com` address:

### Step A — Receive Emails (Cloudflare)
1. Open **Cloudflare Dashboard → `fayvionai.com` → Email → Email Routing → Routing rules**.
2. Click **Create routing rule**:
   - **Email pattern:** `<new-name>` `@ fayvionai.com`
   - **Action:** `Send to an email`
   - **Destination:** `rjaahmad60@gmail.com`
3. Click **Save**.

### Step B — Send Emails from Gmail ("Send mail as")
1. Open **Gmail → Settings (⚙) → See all settings → Accounts and Import → Send mail as → Add another email address**.
2. Enter:
   - **Name:** `FAYVION AI` *(or product name like `SwaadDesk by FAYVION AI`)*
   - **Email address:** `<new-name>@fayvionai.com`
   - **Treat as an alias:** Checked
3. Click **Next Step »** and enter **Resend SMTP**:
   - **SMTP Server:** `smtp.resend.com`
   - **Port:** `465` (**Secured connection using SSL**)
   - **Username:** `resend`
   - **Password:** *(your `RESEND_API_KEY`)*
4. Click **Add Account »**, open the verification email that arrives in `rjaahmad60@gmail.com`, and confirm.

---

## 4. Production App Environment Variables (Vercel)

When switching the website/CRM from Gmail SMTP to Resend for `@fayvionai.com` sending:
- `RESEND_API_KEY` = *(from Resend Dashboard)*
- `RESEND_FROM_EMAIL` = `FAYVION AI <hello@fayvionai.com>`
- `RESEND_REPLY_TO` = `hello@fayvionai.com`
