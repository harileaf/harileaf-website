# Cloudflare and robots.txt settings for haribhari.com and harileaf.org

Checked on the live sites on 30 November 2026. For Nishit, or whoever holds the Cloudflare login.

The aim is simple: every search engine and every AI assistant should be able to read both sites. Only the private pages stay closed (admin, cart, checkout, orders).

Two things decide this. The `robots.txt` file tells crawlers what they may read. Cloudflare can also turn a crawler away before it reaches the site, whatever `robots.txt` says. Both have to be right.

## 1. What was found

| Check | haribhari.com | harileaf.org |
|---|---|---|
| Cloudflare's own block at the top of `robots.txt` | No | Yes. Cloudflare adds a block that closes the site to GPTBot, ClaudeBot, Google-Extended, GoogleOther, CCBot, Bytespider, Amazonbot, Applebot-Extended, meta-externalagent, Baiduspider, PetalBot and others |
| "Content-Signal" line | No | Yes: `search=yes, ai-train=no, use=reference` |
| Our own part of `robots.txt` | Open to all. Names six AI crawlers as welcome | Open to all, with private pages closed |
| A request that gives its name as Googlebot or bingbot | Answered (200) | Answered (200) |
| A request that gives its name as GPTBot, ClaudeBot, PerplexityBot, CCBot or Bytespider | Answered (200) | Refused (403) |
| A request that gives its name as OAI-SearchBot, ChatGPT-User, Google-Extended, Applebot or meta-externalagent | Answered (200) | Answered (200) |

What this means:

- **haribhari.com is open.** Nothing needs to change there except the small additions in section 3.
- **harileaf.org is partly closed to AI.** Cloudflare refuses several AI crawlers at the door, and its `robots.txt` tells more of them to stay away. PerplexityBot is an AI search engine's crawler, so harileaf.org cannot appear in Perplexity today. Google-Extended is closed, so the Gemini app cannot use the site's pages.
- **haribhari.org** forwards every address to harileaf.org, so it follows whatever harileaf.org does. It should forward to haribhari.com (see the SEO file, point 1.2).

One limit of the test: the requests came from this computer using each crawler's name, not from the real crawlers. The Cloudflare dashboard shows what the real crawlers get. Section 5 says where to look.

## 2. Cloudflare: what to change

Cloudflare has changed the names of these settings more than once, so the label on the screen may differ slightly. Look for the names in the second column. Do each step for all three domains: haribhari.com, harileaf.org and haribhari.org.

| No. | Where to look | Set it to | Why |
|---|---|---|---|
| 1 | Security, then Settings. Filter by "Bot traffic". Open "Block AI bots", or "Configure AI bot policies" | "Do not block". If the screen shows three groups (Search, Agent, Training), set all three to Allow | This is the setting that refuses GPTBot, ClaudeBot and PerplexityBot on harileaf.org today |
| 2 | Same page: "Instruct AI bot traffic with robots.txt", also called managed robots.txt or "Bot Preference Sync" | Off | This is what adds Cloudflare's block to the top of harileaf.org's `robots.txt`. After turning it off, open `/robots.txt` and check that the lines between "BEGIN Cloudflare Managed content" and "END Cloudflare Managed Content" are gone |
| 3 | AI Crawl Control (in the left menu of the domain) | Every crawler set to Allow. No crawler set to Block or to charge | This page lists each AI crawler by name and shows how many requests were allowed or blocked |
| 4 | Security, then Settings: "Bot Fight Mode" | Off, unless the site is under attack | It can challenge AI search crawlers even when `robots.txt` allows them. If it must stay on, check step 9 every week |
| 5 | Security, then Settings: "AI Labyrinth" | Off | It feeds made-up pages to AI crawlers it does not trust |
| 6 | Security, then WAF, then Custom rules | No rule that blocks or challenges by country, and no rule that blocks by crawler name | We want buyers in the Gulf, the United Kingdom and the United States to open the site. A country block would stop them and the crawlers that work from those countries |
| 7 | Security level and "Under Attack Mode" | Security level Medium or lower. Under Attack Mode off | Under Attack Mode shows every visitor and every crawler a waiting page |
| 8 | Caching, then Configuration: "Crawler Hints" | On | It tells search engines when a page has changed, so they come back sooner |
| 9 | Security, then Events (or Analytics) | Filter by the words Googlebot, bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot. There should be no "Block" or "Challenge" rows | This is the proof that the real crawlers are getting through |

Three related jobs in Cloudflare, from the SEO files:

| Job | Where | What |
|---|---|---|
| Send `www.haribhari.com` to `haribhari.com` | Rules, then Redirect Rules | Permanent redirect (301), keeping the rest of the address |
| Send `haribhari.org` to `haribhari.com` | Rules, then Redirect Rules | Permanent redirect (301), keeping the rest of the address. Today it goes to harileaf.org |
| Send the shop pages on harileaf.org to the same pages on haribhari.com | Rules, then Bulk Redirects, or in the site code | Permanent redirect (301) for `/shop/`, `/rice/…`, `/spices/…`, `/turmeric/`, `/produce/`, `/our-process/`, `/learn/…`, `/recipes/…` |

### One decision for the owners

Allowing every crawler includes the ones that collect text to train AI models, such as GPTBot, ClaudeBot and CCBot. That is how an assistant comes to know the HariBhari name without searching. It also means the companies may use the site's text in training.

For a farm and a shop that want to be found, allowing all of them is the better choice, and it is what this file sets out. If the owners would rather allow AI search but refuse training, say so, and the settings in steps 1 and 2 change to "Training: Disallow" only.

## 3. robots.txt for haribhari.com

The file on the site today is correct. This version adds more crawler names and keeps the same rules. Each named group repeats the closed pages, because a crawler that finds its own name reads only that group.

```
# HariBhari - https://haribhari.com
# Every search engine and AI assistant may read the shop, the guides and the recipes.
# Only private pages are closed: admin, cart, checkout, orders, review forms and the API.

User-agent: *
Allow: /
Disallow: /admin
Disallow: /keystatic
Disallow: /api/
Disallow: /cart
Disallow: /checkout
Disallow: /order
Disallow: /review
Disallow: /store-unavailable

# AI search, AI assistants and AI training crawlers: all welcome, with the same closed pages.
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: GoogleOther
User-agent: Applebot
User-agent: Applebot-Extended
User-agent: Amazonbot
User-agent: meta-externalagent
User-agent: meta-webindexer
User-agent: DuckAssistBot
User-agent: CCBot
User-agent: Bytespider
Allow: /
Disallow: /admin
Disallow: /keystatic
Disallow: /api/
Disallow: /cart
Disallow: /checkout
Disallow: /order
Disallow: /review
Disallow: /store-unavailable

Sitemap: https://haribhari.com/sitemap-index.xml
Sitemap: https://haribhari.com/sitemap-store.xml
```

Googlebot and bingbot are not named because the first group already covers them. Google's AI answers and Microsoft Copilot use those two crawlers, so they need no extra line.

## 4. robots.txt for harileaf.org

Use this once the shop pages on harileaf.org forward to haribhari.com.

```
# HariLeaf - https://harileaf.org
# Company site of Harileaf Agri Tech LLP. The shop is at https://haribhari.com
# Every search engine and AI assistant may read this site.
# Only the admin pages and the API are closed.

User-agent: *
Allow: /
Disallow: /admin
Disallow: /keystatic
Disallow: /api/

# AI search, AI assistants and AI training crawlers: all welcome, with the same closed pages.
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: GoogleOther
User-agent: Applebot
User-agent: Applebot-Extended
User-agent: Amazonbot
User-agent: meta-externalagent
User-agent: meta-webindexer
User-agent: DuckAssistBot
User-agent: CCBot
User-agent: Bytespider
Allow: /
Disallow: /admin
Disallow: /keystatic
Disallow: /api/

Sitemap: https://harileaf.org/sitemap-index.xml
```

Notes for harileaf.org:

- Until the shop pages are forwarded, keep the present lines for `/cart`, `/checkout`, `/order`, `/review` and `/store-unavailable`, and keep the `sitemap-store.xml` line. Remove them on the day the redirects go live.
- Do not close the old shop addresses (`/shop/`, `/rice/` and the rest) in `robots.txt`. A crawler must be able to open them to see that they now forward to haribhari.com.
- The earlier check found the farm photos were loaded from `/api/photos`, which this file closes. If that is still so, serve the photos from a normal image address so search engines can see them.
- Step 2 in section 2 must be done first. If Cloudflare's block stays at the top of the file, it overrides this file for every crawler it names.

## 5. How to check afterwards

1. Open `https://harileaf.org/robots.txt` and `https://haribhari.com/robots.txt` in a browser. Neither should contain the words "Cloudflare Managed".
2. From a terminal, ask for each home page with a crawler's name. Each should answer 200.

   ```
   curl -s -o /dev/null -w "%{http_code}\n" -A "GPTBot" https://harileaf.org/
   curl -s -o /dev/null -w "%{http_code}\n" -A "PerplexityBot" https://harileaf.org/
   curl -s -o /dev/null -w "%{http_code}\n" -A "ClaudeBot" https://harileaf.org/
   ```

3. In Google Search Console, open Settings, then "robots.txt", and check that the file was fetched without errors for each site.
4. In Bing Webmaster Tools, use "URL Inspection" on the home page of each site.
5. A week later, open AI Crawl Control in Cloudflare. The crawlers should show allowed requests and no blocked ones.

## 6. What `robots.txt` cannot do

- It does not make a site rank. It only removes a barrier.
- It does not hide private pages from people. Those are protected by the login.
- A crawler that a person triggers from inside an assistant (ChatGPT-User, Perplexity-User) may not read `robots.txt` at all. It is named here only to make the welcome plain.

## Sources

- Cloudflare: [Block AI bots](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots), [managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt), [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/index.md), [new AI traffic options](https://blog.cloudflare.com/content-independence-day-ai-options/), [Content Signals Policy](https://blog.cloudflare.com/content-signals-policy)
- Crawler names: [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity](https://docs.perplexity.ai/guides/bots), [Google](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers), [Meta](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers), [Search Engine Journal list](https://www.searchenginejournal.com/ai-crawler-user-agents-list/)
- The state of both sites: read from the live `robots.txt` files and from test requests on 30 November 2026.

## Status on 1 December 2026

- harileaf.org: in Cloudflare, Security, Settings, "AI Crawler and Agent access policies", Training was changed from Disallow to Allow and saved. Search and Agents were already Allow. Bot Fight Mode and AI Labyrinth are off.
- After the change, GPTBot, ClaudeBot, PerplexityBot, CCBot, Bytespider, OAI-SearchBot and Googlebot all get the page (200) on harileaf.org. Before, five of them got 403.
- The Cloudflare block list is gone from harileaf.org/robots.txt. It now matches haribhari.com: everything open except admin, cart, checkout and similar private paths.
- haribhari.com was already open to all of these crawlers, with the same settings.
- Nothing for Nishit to change here. If the site's own robots.txt is edited later, keep AI crawlers allowed.
