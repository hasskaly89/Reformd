# Reformd launch checklist

Everything here happens at or just before the switch from Squarespace. Until step 4, the live site is untouched.

## 1. Business facts (owner)
- [x] Reviews: live Google reviews via the repu.ai widget (42c91ec9f33ae8a4), plus ClassPass ratings (checked 17 Nov). Check the widget renders on the preview and shows both studios.
- [ ] About: founder name, photo and verified credentials.
- [x] Classes: 50 minutes, grip socks required (sold with towels at the desk), arrive 10 minutes early (9 Nov). Still to add: intensity and who each class suits.
- [ ] Cecil Hills map pin from the Google Business Profile (`lib/constants.ts`, `geo`).
- [ ] Kings Park Lite contract code (`lib/constants.ts`, `contractIds`).
- [ ] Photos, rights: written confirmation that Big Creativa's edits and the 19 Jan shoot are licensed for website use, and that every recognisable member/instructor has consented.
- [x] Photos, Cecil Hills: wide studio image is DSC05704.jpg (owner-picked, 8 Nov), cropped to remove a delivery box. It predates opening (shelves empty); swap for a current wide shot when one exists.
- [ ] Photos, gaps: Ignite jumpboard shot (current image is a lunge placeholder); creche playroom shot added 19 Nov (owner photo, tidied).
- [ ] Photos, Kings Park wide in session: IMG_2117 (10 Feb shoot) is over the 10 MB Drive transfer limit; export it at about 3 MB if wanted.

## 1b. Protect what already brings leads (from the meeting review)
- [ ] The exit pop-up is the top-clicked lead source today. The new site's pop-up has desktop exit intent, and it only sends leads once the PD Wise settings below are in Vercel; test it end to end before DNS switches.
- [ ] Organization legal name for schema (`legalName`), if you want it shown; confirm the exact registered name.

## 1c. Measurement: set up BEFORE launch (so there's a "before" to compare against)
Live-site baseline, Squarespace Analytics 27 Aug - 25 Nov 2026: 3,044 visits, 2,214 unique visitors, 7,174 pageviews, 44.8% bounce, 77% mobile. Sources: direct 55%, Google 23%, Trialus 15% (447), Linktree 3%, social 2%. Top pages: home 1,543, classes 1,021, Kings Park timetable 935, Cecil Hills timetable 804, pricing KP 675 / CH 655. Google keywords: none, because Search Console is disconnected.
- [ ] **Google Search Console (owner, ~10 min, doesn't touch the live site):** search.google.com/search-console > Add property > **Domain** > `reformdpilates.com.au`. Add the TXT record it gives you at the DNS provider (Squarespace Domains), then Verify. A Domain property covers www, the apex and both the old and new sites, so it survives the switch with no re-verification.
- [ ] Search Console, two weeks later: export Performance > Queries and Pages for the last 3 months as the pre-launch baseline. Use it to update the query table in `CLAUDE.md`.
- [ ] Optional: reconnect Search Console inside Squarespace (Analytics > Search Keywords) so the old dashboard shows real terms until launch.
- [ ] **GA4 (owner):** analytics.google.com > Admin > Create property "Reformd Pilates website" (Australia, AUD, timezone Sydney) > Web stream for `https://www.reformdpilates.com.au`, with Enhanced measurement on (default). Copy the Measurement ID (`G-...`).
- [ ] GA4 > Admin > Data retention: 14 months (default is 2).
- [ ] GA4 > Admin > Product links > Search Console: link the Domain property above.
- [ ] Trialus (Google lead capture landing page) stays as it is. No change needed.

## 2. Transactions (test with a real, approved customer account)
- [ ] In a private/incognito window, open every pricing tile at both studios and confirm the product, price and terms Mindbody shows.
- [ ] Complete one intro-offer purchase per studio. Confirm the payment, the confirmation email and the booking in Mindbody.
- [ ] Studio form and pop-up: submit a test lead per studio. Confirm it appears on that location's Recovr Leads board with source "Website ...", and that the Lead received SMS arrives with a working link.

## 2b. Hosting account (owner, before launch)
- [ ] Vercel on the **Pro** plan (Settings > Billing). Hobby is non-commercial only.
- [ ] 2FA on the Vercel and GitHub accounts.
- [ ] A second owner on the Vercel team (business owner or a business email), and a spend limit (Settings > Billing).
- [ ] PD Wise token stored as a **Sensitive** environment variable.

## 3. Vercel settings (Production environment)
- [ ] `NEXT_PUBLIC_SITE_URL=https://www.reformdpilates.com.au` (or unset, which defaults to the same).
- [x] **Recovr keys added in Vercel (owner, 11 Dec; permissions: Update clients, See clients, See client phone numbers and emails; never expire, rotate each December).** Original step: in Recovr, an owner or manager opens **Account > API** at each studio's location and creates a personal access token with `clients:write` and `contact_details:read`. Add them in Vercel as `RECOVR_TOKEN_CECIL_HILLS` and `RECOVR_TOKEN_KINGS_PARK` (Production and Preview, **Sensitive**). Never paste them in chat. Leads then land on Recovr's Leads board as "Website studio page form" or "Website intro offer pop-up", with studio, page, offer link and consent in the answers.
- [ ] Recovr: build a **Lead received** workflow per location that sends the intro-offer SMS (Recovr starts it once per new lead). Recovr then tracks each lead against Mindbody: new, visited, member.
- [ ] Order the site tries: Recovr, then PD Wise, then `CRM_WEBHOOK_URL`. Remove the PD Wise variables once Recovr is confirmed working.
- [ ] (Legacy) PD Wise (from PD): `PDWISE_TOKEN_<STUDIO>` (Private Integration token with contacts.write, opportunities.readonly, opportunities.write) and `PDWISE_LOCATION_ID_<STUDIO>` for CECIL_HILLS and KINGS_PARK (or un-suffixed if one sub-account). Optional `PDWISE_PIPELINE` / `PDWISE_STAGE` if the stage isn't literally "No Purchase".
- [ ] PD Wise workflow: trigger on opportunity created in "No Purchase" (or tag `website-intro-offer`) and send the intro-offer SMS. The site creates the lead; PD Wise sends the text.
- [ ] Optional: `CRM_WEBHOOK_URL` as a backup path, plus `INTRO_OFFER_SMS_URL_CECIL_HILLS` / `_KINGS_PARK` if PD supplies tracked links.
- [ ] Optional: `INSTAGRAM_FEED_CECIL_HILLS` / `_KINGS_PARK`.
- [ ] Meta Pixel: **off at launch** (decided 8 Dec). Checked the ad account: every active ad set and every pixel audience uses only the landing-page subdomains (chintro, kpintro, cecilbirthday, kingspark), never www. To add it later: `NEXT_PUBLIC_META_PIXEL_ID=1571899406800868` in Production, then redeploy; the privacy policy updates itself.
- [ ] `NEXT_PUBLIC_GA4_ID=G-...` in **Production only** (previews stay out of the data). The site then sends: `generate_lead` (form or pop-up submitted), `intro_offer_checkout` (sent to a studio's Mindbody intro offer), `mindbody_click` (other Mindbody links), `phone_click`.
- [ ] Leave `NEXT_PUBLIC_FEEDBACK_EMAIL` unset in Production (the feedback button is preview-only anyway).
- [ ] Adobe Fonts kit `kkx7tho`: allowed domains include the production domain.

## 4. Go live (target: Thursday 10 Dec 2026, morning)
Go/no-go: test lead per studio lands on the Recovr Leads board, and one $49 purchase per studio completes. Pre-launch check (8 Dec): 32 page views at iPhone 13 and 1440px, no console errors, overflow, broken images or dead links; 109/116 launch checks pass (the other 7 test the real domain and pass after DNS).
- [ ] Owner checks the ClassPass ratings still read 4.9 (1,000+) Cecil Hills and 4.8 (500+) Kings Park; update `CLASSPASS_RATINGS` if not.
- [ ] Merge the PR into `main` (owner's explicit go). Vercel builds Production.
- [ ] Vercel > Settings > Environment Variables > Production: `ALLOW_INDEXING=true` (plus GA4 and PD Wise from section 3).
- [ ] Vercel > Domains: add `www.reformdpilates.com.au` (primary) and `reformdpilates.com.au` (redirect to www). Note the DNS values Vercel shows.
- [ ] Redeploy Production so the settings apply.
- [ ] Squarespace > Domains > reformdpilates.com.au > DNS:
  1. **Screenshot every record first.** That screenshot is the rollback.
  2. Change **only** the website records: the `@` A records and the `www` CNAME, to the values Vercel shows. If they sit inside the "Squarespace Defaults" preset, remove that preset and add Vercel's records.
  3. **Do not touch** `chintro`, `kpintro`, `kingspark`, `cecilbirthday` or any other subdomain: those are the live Meta ad landing pages. **Do not touch** MX or TXT records (email, verification). **Do not change nameservers.**
- [ ] Wait for Vercel > Domains to show both domains as Valid with SSL issued (usually minutes).
- [ ] Run `node scripts/verify-launch.mjs https://www.reformdpilates.com.au`. Every check must pass (includes the legacy redirects: /home, /book, /coming-soon, /cecil-hills, /kings-park, /pricing-cecil-hills, /pricing-kings-park).
- [ ] GA4 > Reports > Realtime: open the site on your phone, tap a Mindbody link, and confirm the visit and `mindbody_click` appear. Submit one test lead and confirm `generate_lead` and `intro_offer_checkout`.
- [ ] GA4 > Admin > Events: mark `generate_lead` and `intro_offer_checkout` as **key events** (they show up to mark once they've fired once).
- [ ] Linktree: point the Instagram bio links straight at the new pages (`/studios/...`, `/schedule/...`) instead of relying on redirects.
- [ ] Check the ad landing pages still load: chintro, kpintro (and cecilbirthday, kingspark if in use).
- [ ] Keep the Squarespace site available (unpublished, not deleted) for 2-3 weeks. Keep the domain registration; cancel only the site plan after that.
- **Rollback:** a bad deploy: Vercel > Deployments > previous one > Instant Rollback (seconds). A wider problem: restore the screenshotted DNS records (minutes, up to about an hour).

## 5. After launch
- [ ] Google Search Console (already verified in 1c): submit `https://www.reformdpilates.com.au/sitemap.xml`, then watch Pages and 404 reports daily for two weeks. Any old URL with a 404 gets a redirect in `next.config.mjs`.
- [ ] Google Business Profiles: website links point to the matching studio page; hours match the site.
- [ ] Monthly: compare GA4 `intro_offer_checkout` and `generate_lead` with Mindbody intro-offer sales and PD Wise leads per studio. The gap between checkouts started and intro sales is the Mindbody checkout drop-off.
- [ ] Monthly: Search Console queries vs the `CLAUDE.md` query table. Fix any query landing on the wrong page.
- [ ] Bing Webmaster Tools: import the site from Search Console (one click), submit `/sitemap.xml`. Bing's index also feeds ChatGPT search and Copilot answers.
- [ ] Check `/llms.txt` loads on the live domain (it's generated from `lib/constants.ts`, so it updates itself when prices or times change).
- [ ] Re-run the schema check after any image or page change: every JSON-LD block should parse and every image it references should load (Schema Markup Validator: validator.schema.org).
