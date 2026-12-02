# Cloudflare prompt for the Chrome agent

Written on 2 December 2026. For the owner or Nishit: whoever is logged in to the company Cloudflare account in Chrome.

**Result: the owner ran this prompt on 2 December 2026 and all three jobs are done.** It does not need to be run again. The results are in `reports/Cloudflare and robots settings for both sites.md`, under "Status on 2 December 2026". The prompt is kept here as a record, and as a pattern for the next dashboard job.

How to use it: open the Cloudflare dashboard in Chrome, open the Claude extension, and paste everything inside the box below. When the agent has finished, copy its report and give it to Claude Code, so the report files can be updated and the redirects can be tested from outside.

Three jobs are in the prompt:

1. haribhari.com: forward `www.haribhari.com` to `haribhari.com`, except addresses under `/api/`.
2. haribhari.com and harileaf.org: turn "Crawler Hints" on.
3. haribhari.com and harileaf.org: read the bot settings and report them. No change.

haribhari.org is left alone. It forwards to harileaf.org, by the owner's decision of 2 December 2026.

Why the rule leaves `/api/` alone: Razorpay and the courier post to `/api/webhooks/razorpay` and `/api/webhooks/courier`. If their dashboards hold the `www` address, a redirect would stop those messages. Nothing under `/api/` is a page, so leaving it open on `www` costs nothing in search.

```
You are working in my Chrome. I am already logged in to the Cloudflare dashboard (dash.cloudflare.com) and I own this account. Please do the three jobs below, in order, and give me the report at the end.

BACKGROUND
- The account holds three domains. haribhari.com is our online shop. It takes live orders and payments. harileaf.org is our company website. haribhari.org only forwards to harileaf.org.
- The aim: each page has one address, and every search engine and AI crawler can read both sites.

LIMITS
- Do not open or change anything on haribhari.org.
- Do not change DNS records, SSL/TLS, Workers, Zero Trust or Access, billing or the plan. Do not start a trial or an upgrade. Do not accept new terms.
- Change only what Job 1 and Job 2 name. Job 3 is reading only.
- If Cloudflare asks for a password or a login code, stop and tell me.
- If a screen or a label is not as I describe and you cannot find the setting, do not guess. Skip it and say so in the report.

JOB 1. haribhari.com: forward www to the main address
Purpose: www.haribhari.com still opens some pages, for example https://www.haribhari.com/about/, as a second copy of haribhari.com. It should forward to haribhari.com. Addresses under /api/ must NOT be forwarded, because the payment company and the courier post to them.

1. Open haribhari.com, then Rules. Look at Redirect Rules, Page Rules and Bulk Redirects. If a rule already forwards www.haribhari.com, do not add another one. Tell me what it says and go to Job 2.
2. Otherwise create a Redirect Rule (a Single Redirect) with these values:
   - Rule name: Redirect from WWW to root
   - When incoming requests match: Custom filter expression. Choose "Edit expression" and paste this line:
     (http.host eq "www.haribhari.com" and not starts_with(http.request.uri.path, "/api/"))
   - Then, URL redirect. Type: Dynamic
   - Expression: concat("https://haribhari.com", http.request.uri.path)
   - Status code: 301
   - Preserve query string: ticked
3. Before you press Deploy, check that the screen shows exactly these values. Then press Deploy.
4. Test in a new tab:
   - https://www.haribhari.com/about/?x=1 should end on https://haribhari.com/about/?x=1
   - https://www.haribhari.com/privacy/ should end on https://haribhari.com/privacy/
   - https://www.haribhari.com/api/store/products should stay on www.haribhari.com and show data. It must not be forwarded.
   - https://haribhari.com/ should open as normal.
   If any test fails, turn the new rule off (disable it, do not delete it) and tell me.

JOB 2. Crawler Hints on, for haribhari.com and harileaf.org
For each of the two domains open Caching, then Configuration, then "Crawler Hints". If it is off, turn it on. If it is already on, leave it. Tell me what it was before.

JOB 3. Read the bot settings on haribhari.com and harileaf.org. Change nothing.
For each of the two domains, tell me the present value of:
a. Security, then Settings: the AI crawler setting. It may be called "Block AI bots", "AI Crawler and Agent access policies" or "Configure AI bot policies". I want: not blocking, with Search, Agent and Training all on Allow.
b. Same page: "Managed robots.txt", also called "Instruct AI bot traffic with robots.txt". I want: off.
c. Same page: "Bot Fight Mode". I want: off.
d. Same page: "AI Labyrinth". I want: off.
e. "Under Attack Mode" and the security level. I want: Under Attack Mode off.
f. Security, then WAF or Security rules, then Custom rules: list every rule with its name, its expression, its action, and whether it is on.
g. AI Crawl Control: any crawler set to Block or to charge.
h. Security, then Events or Analytics, last 7 days: any Block or Challenge rows where the user agent contains Googlebot, bingbot, OAI-SearchBot, GPTBot, ClaudeBot or PerplexityBot. Give the count for each name.
If a value is not what I want, do not change it. Only report it.

REPORT (use this layout)
JOB 1: done, or already existed, or not done. The final values of the rule. The result of each of the four tests.
JOB 2: haribhari.com: was ..., now ... | harileaf.org: was ..., now ...
JOB 3: one table with rows a to h and one column for each domain. Mark every value that differs from what I want.
PROBLEMS: anything you skipped, could not find, or were not sure about.
```

## After the agent has finished

1. Give its report to Claude Code. It will test `www.haribhari.com` from outside and update `reports/Cloudflare and robots settings for both sites.md`.
2. Nishit: in the Razorpay and courier dashboards, check which address the webhooks use. If either uses `www.haribhari.com`, change it to `haribhari.com`. The rule above keeps both working in the meantime.
3. If Job 3 shows a setting that blocks a crawler, the owner decides whether to turn it off.
