# Reformd launch checklist

Everything here happens at or just before the switch from Squarespace. Until step 4, the live site is untouched.

## Owner to-do now (open as of 15 Dec)
- [x] **Vercel:** `NEXT_PUBLIC_GA4_ID` = `G-5CXZSXGN77` added, Production only, type Config (15 Dec). No redeploy needed; it applies at the launch build.
- [ ] GA4: add your own Google account as a second Administrator (section 1c).
- [ ] **Short links for SMS (built 19 Dec):** `reformdpilates.com.au/49ch` and `/49kp` redirect (302) to each studio's $49 Mindbody offer and log a GA4 `short_link_click` event (`link`, `studio`, `src`; add `?src=email` for other channels). They only work once DNS points here, so swap them into the Recovr welcome texts **after** cutover, not before (until then the domain still serves Squarespace and the link would 404).
- [ ] Vercel: add `GA4_API_SECRET` (Production, Sensitive) from GA4 > Admin > Data streams > Website > Measurement Protocol API secrets. Without it the short links still redirect but clicks are only in the Vercel log. Then mark `short_link_click` as a key event in GA4.
- [ ] **Recovr welcome SMS sends from the PD Wise number 0485 038 144** (live test 19 Dec, Cecil Hills: one text 2.5 min after the lead, correct $49 link, STOP line, no duplicate). Confirm with Point Dot that this number stays live until it is transferred to Reformd's Twilio; if it goes when PD Wise closes, the welcome texts stop. v2 was meant to send from Recovr Phone 0420 115 562, so check which sender the live workflow uses.
- [ ] **6- and 12-month memberships (built 19 Dec, switched off):** Essentials $43/$39, Accelerate $65/$60, Infinite $79/$74 a week (codes CH 141-146, KP 143-148, from the owner's table; checked 19 Dec they're in Mindbody but not sold online). To go live per studio: (1) in Mindbody set **Sell Online** on for that studio's six contracts; (2) set `LONGER_TERMS_ONLINE` for that studio to `true` in `lib/constants.ts`; (3) after deploy, tap each 6 mo / 12 mo Join button and confirm Mindbody shows the right contract and price. Lite and Elevate stay as they are, 12-week/26-week only (owner, 19 Dec). Open questions: do the long terms have different cancellation or creche terms; do students get them.
- [ ] **SMS numbers to Reformd's Twilio (status 19 Dec):** Reformd Twilio account active (owner has the Account SID). Australia Mobile Business regulatory bundle submitted 19 Dec under REFORMD PILATES STUDIO PTY LTD, Pending Review (1-3 business days). Both numbers (+61 485 038 144 Cecil Hills, +61 485 000 509 Kings Park) are in Point Dot's own Twilio account, so it's a Twilio-to-Twilio transfer: once the bundle is approved, both sides lodge matching Twilio Support tickets (waiting on Point Dot's Account SID). **Until the transfer completes, Point Dot must keep both numbers active and connected to Recovr; get that in writing.** After transfer: connect Reformd's Twilio to Recovr at each location, make it the default SMS channel, run one test lead per studio.
- [ ] Text Point Dot both Recovr lead webhook URLs, then email them `docs/Ad-pages-to-Recovr-webhook-setup.pdf` (section 1b).
- [ ] Review both studios' welcome SMS workflows before switching them on (section 3).

## 1. Business facts (owner)
- [x] Reviews: live Google reviews via the repu.ai widget (42c91ec9f33ae8a4), plus ClassPass ratings (checked 17 Nov). Check the widget renders on the preview and shows both studios.
- [ ] About: founder name, photo and verified credentials.
- [x] Classes: 50 minutes, grip socks required (sold with towels at the desk), arrive 10 minutes early (9 Nov). Still to add: intensity and who each class suits.
- [ ] Cecil Hills map pin from the Google Business Profile (`lib/constants.ts`, `geo`).
- [x] Kings Park Lite contract code: 136 (read from Mindbody, 16 Dec).
- [x] 16 Dec (studio team): new class times for both studios; Dynamic is the jumpboard class, Ignite | Fired Up is HIIT; women-only Balanced runs at both studios and suits beginners and women who want a female-only space.
- [x] 18 Dec (Selina): Flow | Mat x Reformer added (both studios, 50 min, all levels, launched early Dec). Lift names now match Mindbody. Arrival: 10 min first visit, 5 min after; more than 5 min late may be refused entry. October shoot was at Cecil Hills (named in alt text).
- [ ] Flow photo (currently a plain tile) and a Dynamic jumpboard photo: next shoot.
- [x] Kings Park class times: owner confirmed 18 Dec that Selina's list (Mon 6:00am, Thu 6:00am) is the new timetable going forward. Site already shows it.
- [ ] Mindbody Kings Park timetable still starts Mon 7:00am and Thu 5:00am in January. Studio team to update it so the live schedule matches the published hours.
- [ ] Recovr: Kings Park "First Booking Welcome" SMS says arrive 5 minutes early; first visits are 10.
- [ ] Google Business Profile hours for both studios: no owner assigned yet.
- [x] Test purchase: dropped (owner, 20 Dec). The $49 links are the same ones already selling through the Recovr welcome text, checkout is Mindbody's own, and every purchase link was checked against Mindbody instead (section 2).
- [ ] Skill Lab | Light Spring Tension (both studios, Fridays) is on Mindbody but not on the site yet: owner to decide.
- [x] Infinite Student: $65/wk, 12-week minimum, uni/TAFE ID, free creche; codes Cecil Hills 140, Kings Park 142 (read from Mindbody, 16 Dec).
- [ ] Google Business Profile: update both studios' hours to match the new class times (the site is updated; Google is separate).
- [ ] Photos, rights: written confirmation that Big Creativa's edits and the 19 Jan shoot are licensed for website use, and that every recognisable member/instructor has consented.
- [x] Photos, October Refresher shoot (taken 21 Oct 2026, Drive folder "OctoberRefresher", 147 images): owner confirmed rights and member consent on 16 Dec. Four are on the site since 15 Dec: Balanced (#78), Dynamic (#16), Recharge (#89), About instructor (#113). Studio not yet confirmed, so no suburb in alt text.
- [x] Photos, Cecil Hills: wide studio image is DSC05704.jpg (owner-picked, 8 Nov), cropped to remove a delivery box. It predates opening (shelves empty); swap for a current wide shot when one exists.
- [ ] Photos, gaps: Ignite jumpboard shot (current image is a lunge placeholder); creche playroom shot added 19 Nov (owner photo, tidied).
- [ ] Photos, Kings Park wide in session: IMG_2117 (10 Feb shoot) is over the 10 MB Drive transfer limit; export it at about 3 MB if wanted.

## 1b. Protect what already brings leads (from the meeting review)
- [ ] The exit pop-up is the top-clicked lead source today. The new site's pop-up has desktop exit intent and sends leads to Recovr (keys in Vercel since 11 Dec); test it end to end per studio before DNS switches.
- [ ] Meta ad pages (chintro, kpintro: WordPress, run by Point Dot) now need their own route to Recovr, because PD Wise was cancelled on 15 Dec. Route: Gravity Forms Webhooks feed to each location's Recovr **Lead webhook** URL (Account > API > Lead webhook; the URL is the credential, so it's texted to Point Dot, never emailed). Setup sheet for Point Dot: `docs/Ad-pages-to-Recovr-webhook-setup.pdf`. Status 15 Dec: Cecil Hills URL created; Kings Park URL being created; Point Dot not yet briefed. Done when a test entry from each page shows on that location's Recovr Leads board and under Recent deliveries.
- [ ] After both ad pages pass: revoke the Cecil Hills token "Cecil Hills ad pages" (a backup only, never used). **Never revoke the "Reformd website" token at either location**: it's the website's live connection.
- [ ] Ad pages have no SMS consent line. Ask Point Dot to add under the button: "By submitting, you agree to receive texts and emails from Reformd Pilates about your offer. Reply STOP to opt out."
- [x] Registered names (ABR, owner 19 Dec): Cecil Hills REFORMD PILATES STUDIO PTY LTD (ABN 81 680 616 853); Kings Park REFORMD PILATES STUDIO KP PTY LTD (ABN 50 690 177 149). In each studio's JSON-LD as `legalName` and `taxID`. Not shown on the page.

## 1c. Measurement: set up BEFORE launch (so there's a "before" to compare against)
Live-site baseline, Squarespace Analytics 27 Aug - 25 Nov 2026: 3,044 visits, 2,214 unique visitors, 7,174 pageviews, 44.8% bounce, 77% mobile. Sources: direct 55%, Google 23%, Trialus 15% (447), Linktree 3%, social 2%. Top pages: home 1,543, classes 1,021, Kings Park timetable 935, Cecil Hills timetable 804, pricing KP 675 / CH 655. Google keywords: none, because Search Console is disconnected.
- [ ] **Google Search Console (owner, ~10 min, doesn't touch the live site):** search.google.com/search-console > Add property > **Domain** > `reformdpilates.com.au`. Add the TXT record it gives you in **GoDaddy** DNS (see section 2b), then Verify. A Domain property covers www, the apex and both the old and new sites, so it survives the switch with no re-verification.
- [ ] Search Console, two weeks later: export Performance > Queries and Pages for the last 3 months as the pre-launch baseline. Use it to update the query table in `CLAUDE.md`.
- [ ] Optional: reconnect Search Console inside Squarespace (Analytics > Search Keywords) so the old dashboard shows real terms until launch.
- [x] **GA4 created (15 Dec):** account "Reformd Pilates" (420596594), property "Reformd Pilates website" (569838569), owned by cecilhills@reformdpilates.com.au. Web stream "Website" for `https://www.reformdpilates.com.au`, Enhanced measurement on. **Measurement ID `G-5CXZSXGN77`.** Sydney time, AUD, industry Beauty & Fitness, objective Generate leads. No Search Console, Ads or BigQuery links yet. Before this, no Google tag ran on the live site or either ad page, so there's no older data to carry over.
- [x] GA4 > Admin > Data retention: 14 months (event and user data, 15 Dec).
- [ ] GA4 > Admin > Account access management: add the owner's own Google account as a second **Administrator**, so analytics isn't tied to one studio mailbox.
- [ ] GA4 > Admin > Product links > Search Console: link the Domain property above.
- [ ] Trialus (Google lead capture landing page) stays as it is. No change needed.

## 2. Transactions (test with a real, approved customer account)
- [x] Every Mindbody link on the site checked against Mindbody (20 Dec, 24 links across home, pricing, studio, schedule, creche, classes and private sessions pages): both $49 offers open "Intro Offer | 4 for $49" at $49.00; Lite/Essentials/Elevate/Accelerate open the 1/2/3/4-classes-a-week contracts at $30/$47/$65/$69; Infinite opens "Unlimited P/W" at $85; the three student contracts at $40/$45/$65; packs $35/$310/$599; creche $5. Matches the site at both studios.
- [x] Paid intro-offer test purchase: dropped by owner (20 Dec), see section 1.
- [x] (Passed both studios 19 Dec, see section 4.) Studio form and pop-up: submit a test lead per studio. Confirm it appears on that location's Recovr Leads board with source "Website ...", and that the Lead received SMS arrives with a working link.

## 2b. Hosting account (owner, before launch)
- [x] Vercel on the **Pro** plan (owner confirmed 19 Dec).
- [x] 2FA on the Vercel and GitHub accounts (owner confirmed 19 Dec).
- [x] Vercel spend limit set (owner confirmed 19 Dec).
- [ ] A second owner on the Vercel team (business owner or a business email). Not a launch blocker.
- [x] Recovr tokens stored as locked environment variables (lock icon in Vercel, checked 15 Dec).
- [ ] **Domain and DNS live in GoDaddy, not Squarespace** (live DNS check, 19 Dec). Nameservers are GoDaddy (`ns23`/`ns24.domaincontrol.com`). The website records point at Squarespace: four `@` A records (198.185.159.144/145, 198.49.23.144/145) and `www` CNAME `ext-cust.squarespace.com`. Email MX is Google (`smtp.google.com`). `chintro` points at Point Dot's host. The GoDaddy account belongs to the owner's brother; **he is on call for about 15 minutes on launch day** to make the change in section 4. Before launch, he confirms: auto-renew on and the expiry date, the card on file is current, and whose name/ABN the domain is registered to (it should be the company; if it's him personally, fix after launch). Later, optional: move the domain into a business-owned GoDaddy account (doesn't touch DNS).

## 3. Vercel settings (Production environment)
- [ ] `NEXT_PUBLIC_SITE_URL=https://www.reformdpilates.com.au` (or unset, which defaults to the same).
- [x] **Recovr keys added in Vercel (owner, 11 Dec; permissions: Update clients, See clients, See client phone numbers and emails; never expire, rotate each December).** Original step: in Recovr, an owner or manager opens **Account > API** at each studio's location and creates a personal access token with `clients:write` and `contact_details:read`. Add them in Vercel as `RECOVR_TOKEN_CECIL_HILLS` and `RECOVR_TOKEN_KINGS_PARK` (Production and Preview, **Sensitive**). Never paste them in chat. Leads then land on Recovr's Leads board as "Website studio page form" or "Website intro offer pop-up", with studio, page, offer link and consent in the answers. **Checked 15 Dec:** both variables are in Vercel for Production and Preview, and each location has one token named "Reformd website" (Kings Park scopes: read clients, update clients, contact details).
- [ ] Recovr: a **Lead received** workflow per location that sends the intro-offer SMS (Recovr starts it once per new lead). Recovr then tracks each lead against Mindbody: new, visited, member. Status 15 Dec: Cecil Hills has "New Lead Instant Outreach" in **Draft**; Kings Park still to review. Before switching on, check: new leads only, the right studio's $49 link, a STOP line, a follow-up after 2 days. Switch on the same day PD Wise stops texting, so nobody gets two texts or none.
- [x] PD Wise (Point Dot's GoHighLevel) cancelled 15 Dec; it was never connected in Vercel. The site's only lead route is Recovr. If a Recovr push fails, the visitor still gets the direct Mindbody "claim now" link, but the lead is only logged in Vercel, not saved anywhere. The PD Wise and `CRM_WEBHOOK_URL` code paths stay dormant (unset), and can be removed later.
- [ ] Optional: `INTRO_OFFER_SMS_URL_CECIL_HILLS` / `_KINGS_PARK` for tracked offer links.
- [ ] Optional: `INSTAGRAM_FEED_CECIL_HILLS` / `_KINGS_PARK`.
- [ ] Meta Pixel: **off at launch** (decided 8 Dec). Checked the ad account: every active ad set and every pixel audience uses only the landing-page subdomains (chintro, kpintro, cecilbirthday, kingspark), never www. To add it later: `NEXT_PUBLIC_META_PIXEL_ID=1571899406800868` in Production, then redeploy; the privacy policy updates itself.
- [x] `NEXT_PUBLIC_GA4_ID=G-5CXZSXGN77` in **Production only** (previews stay out of the data), added 15 Dec as Config (not a secret). The site then sends: `generate_lead` (form or pop-up submitted), `intro_offer_checkout` (sent to a studio's Mindbody intro offer), `mindbody_click` (other Mindbody links), `phone_click`.
- [ ] Leave `NEXT_PUBLIC_FEEDBACK_EMAIL` unset in Production (the feedback button is preview-only anyway).
- [x] Adobe Fonts kit `kkx7tho`: no action needed (checked 20 Dec). Adobe no longer uses domain lists for web projects ("You can embed this project on any website you manage"), so it works on the production domain as-is. The site already loads `use.typekit.net/kkx7tho.css` and uses `roc-grotesk-wide`.

## 4. Go live (target: Thursday 17 Dec 2026, morning; fallback Tuesday 27 Jan 2027)
Go/no-go: test lead per studio lands on the Recovr Leads board. **Both passed:** Cecil Hills 19 Dec; Kings Park 19 Dec (website studio form, welcome SMS 2.5 min later with the Kings Park $49 link and STOP line, delivered; 24-hour follow-up SMS delivered 20 Dec; a repeat submission on 20 Dec with the same name and mobile was logged as a new enquiry on the same contact and correctly sent no second welcome text). Both studios' texts send from the PD Wise/LeadConnector numbers (Kings Park 0485 000 509). Purchase links verified 20 Dec. Mobile audit 20 Dec (16 pages, iPhone 13 and iPhone SE 320px): fixed the header forcing 320px phones to 362px wide; studio pages now show the address and Directions link on the first screen and the map straight after the hero; pricing states $49 and "from $30 a week" in the first screen; the schedule timetable starts on the first screen; tap targets lifted to 44px (footer, directions, review arrows, term switch). Launch check 100/100 after the changes. Desktop motion approved by the owner 20 Dec (reviewed on its own copy, then folded in): hero settle, scroll reveal, photo hover; desktop 1024px+ only, off for reduced motion, nothing hidden without JS or in print; measured no change to load speed (main photo ~0.4s either way, +1 KB). To remove it, delete `app/motion.css`, `components/motion/motion.tsx` and their two lines in `app/layout.tsx`. Flow class photo (20 Dec): stand-in `instructor-guiding.jpg` with its own accurate alt text until a mat x reformer photo is shot; swap `image` in `CLASS_FORMATS` when it exists. Full re-check 20 Dec: 16 pages on iPhone 13 and iPhone SE with no overflow or errors; desktop motion on 12 pages; all 24 Mindbody links open the right product, /49ch and /49kp redirect correctly, each studio page links its own Instagram; build, types, lint pass; launch check 100/100. Pre-launch check (8 Dec): 32 page views at iPhone 13 and 1440px, no console errors, overflow, broken images or dead links; 109/116 launch checks pass (the other 7 test the real domain and pass after DNS).
- [x] ClassPass ratings re-checked 20 Dec on both public studio pages: Cecil Hills 4.9 (1,000+ ratings), Kings Park 4.8 (500+ ratings). Match `CLASSPASS_RATINGS`; no change. Re-check every few months.
- [ ] Merge the PR into `main` (owner's explicit go). Vercel builds Production.
- [ ] Indexing is automatic (`lib/site-env.ts`, 16 Dec): it turns on only for a production build whose Vercel production domain is reformdpilates.com.au, so a vercel.app copy is never indexed. Do NOT set `ALLOW_INDEXING` unless you need to force it (`true`/`false`, production only; previews are always blocked). After the first production build on the real domain, check `/robots.txt` shows `Allow: /`. Confirm `NEXT_PUBLIC_GA4_ID` from section 3 is there too.
- [ ] Vercel > Domains: add `www.reformdpilates.com.au` (primary) and `reformdpilates.com.au` (redirect to www). Note the DNS values Vercel shows.
- [ ] Redeploy Production so the settings apply.
- [ ] **GoDaddy** (brother logs in) > My Products > reformdpilates.com.au > DNS:
  1. **Screenshot every record first.** That screenshot is the rollback.
  2. Change **only** the website records to the values Vercel shows: remove **all four** `@` A records pointing at Squarespace (a leftover one sends some visitors to the old site) and add Vercel's; change the `www` CNAME from `ext-cust.squarespace.com` to Vercel's. If GoDaddy has domain Forwarding switched on, turn it off.
  3. **Do not touch** `chintro`, `kpintro`, `kingspark`, `cecilbirthday` or any other subdomain: those are the live Meta ad landing pages. **Do not touch** MX or TXT records (email, verification). **Do not change nameservers.**
- [ ] Wait for Vercel > Domains to show both domains as Valid with SSL issued (usually minutes).
- [ ] Run `node scripts/verify-launch.mjs https://www.reformdpilates.com.au`. Every check must pass (includes the legacy redirects: /home, /book, /coming-soon, /cecil-hills, /kings-park, /pricing-cecil-hills, /pricing-kings-park).
- [ ] GA4 > Reports > Realtime: open the site on your phone, tap a Mindbody link, and confirm the visit and `mindbody_click` appear. Submit one test lead and confirm `generate_lead` and `intro_offer_checkout`.
- [ ] GA4 > Admin > Events: mark `generate_lead` and `intro_offer_checkout` as **key events** (they show up to mark once they've fired once).
- [ ] Linktree: point the Instagram bio links straight at the new pages (`/studios/...`, `/schedule/...`) instead of relying on redirects.
- [ ] Check the ad landing pages still load: chintro, kpintro (and cecilbirthday, kingspark if in use), and that a test entry still reaches Recovr.
- [ ] Keep the Squarespace site available (unpublished, not deleted) for 2-3 weeks, then cancel the Squarespace site plan. The domain is in GoDaddy, so cancelling Squarespace doesn't affect it; confirm in GoDaddy that the domain is listed there before cancelling.
- **Rollback:** a bad deploy: Vercel > Deployments > previous one > Instant Rollback (seconds). A wider problem: restore the screenshotted DNS records (minutes, up to about an hour).

## 5. After launch
- [ ] Google Search Console (already verified in 1c): submit `https://www.reformdpilates.com.au/sitemap.xml`, then watch Pages and 404 reports daily for two weeks. Any old URL with a 404 gets a redirect in `next.config.mjs`.
- [ ] Google Business Profiles: website links point to the matching studio page; hours match the site.
- [ ] Monthly: compare GA4 `intro_offer_checkout` and `generate_lead` with Mindbody intro-offer sales and Recovr leads per studio. The gap between checkouts started and intro sales is the Mindbody checkout drop-off.
- [ ] Monthly: Search Console queries vs the `CLAUDE.md` query table. Fix any query landing on the wrong page.
- [ ] Bing Webmaster Tools: import the site from Search Console (one click), submit `/sitemap.xml`. Bing's index also feeds ChatGPT search and Copilot answers.
- [ ] Check `/llms.txt` loads on the live domain (it's generated from `lib/constants.ts`, so it updates itself when prices or times change).
- [ ] Re-run the schema check after any image or page change: every JSON-LD block should parse and every image it references should load (Schema Markup Validator: validator.schema.org).
