# Reformd launch checklist

Everything here happens at or just before the switch from Squarespace. Until step 4, the live site is untouched.

## Owner to-do now (open as of 15 Dec)
- [x] **Vercel:** `NEXT_PUBLIC_GA4_ID` = `G-5CXZSXGN77` added, Production only, type Config (15 Dec). No redeploy needed; it applies at the launch build.
- [ ] GA4: add your own Google account as a second Administrator (section 1c).
- [ ] **Short links for SMS (built 19 Dec):** `reformdpilates.com.au/49ch` and `/49kp` redirect (302) to each studio's $49 Mindbody offer and log a GA4 `short_link_click` event (`link`, `studio`, `src`; add `?src=email` for other channels). They only work once DNS points here, so swap them into the Recovr welcome texts **after** cutover, not before (until then the domain still serves Squarespace and the link would 404).
- [ ] Vercel: add `GA4_API_SECRET` (Production, Sensitive) from GA4 > Admin > Data streams > Website > Measurement Protocol API secrets. Without it the short links still redirect but clicks are only in the Vercel log. Then mark `short_link_click` as a key event in GA4.
- [ ] **Recovr welcome SMS sends from the PD Wise number 0485 038 144** (live test 19 Dec, Cecil Hills: one text 2.5 min after the lead, correct $49 link, STOP line, no duplicate). Confirm with Point Dot that this number stays live until it is transferred to Reformd's Twilio; if it goes when PD Wise closes, the welcome texts stop. v2 was meant to send from Recovr Phone 0420 115 562, so check which sender the live workflow uses.
- [x] **Boxing Day offer (26-28 Dec): ended and removed.** The offer ended at 12:01am 29 Dec, and on 29 Dec (owner) the banner and all offer code were removed (`lib/promo.ts`, `promo-banner.tsx`). Pricing shows the normal 6/12-month contracts (CH 141-146, KP 143-148). In Mindbody: normal contracts must be on Sell Online, Boxing Day contracts (CH 147-152, KP 149-154) off.
- [x] **6- and 12-month memberships: LIVE 25 Dec** (owner confirmed Mindbody Sell Online is on at both studios). One 12 weeks / 6 months / 12 months switch above Memberships on `/pricing/[studio]`: Essentials $43/$39, Accelerate $65/$60, Infinite $79/$74 a week (codes CH 141-146, KP 143-148). Lite and Elevate are standard terms only. To hide again, set that studio to `false` in `LONGER_TERMS_ONLINE` (`lib/constants.ts`). Owner tapped every 6 mo / 12 mo Join button at both studios on 25 Dec: correct contract and price in Mindbody. Long-term cards show only the minimum term (no savings badges, owner preference). Open questions: do the long terms have different cancellation or creche terms; do students get them.
- [x] **SMS on Reformd's Twilio: FIXED 26 Dec (owner).** Both numbers (+61 485 038 144 Cecil Hills, +61 485 000 509 Kings Park) moved into Reformd's own Twilio account (SID ends 5bcf) on 22 Dec, 11:53pm AEDT; the Australia Mobile Business bundle "Reformd Pilates AU Mobile Business" is approved. Recovr channels: Kings Park 102484 "Twilio +61485000509" (default; the old LeadConnector channel 102000 is gone), Cecil Hills on its Twilio channel.
  - **What broke:** from the transfer until 26 Dec every outbound Recovr text failed at both studios (Kings Park: 0 delivered, 18 failed incl. manual sends; first failure 23 Dec 6:47am). Inbound texts kept working. Twilio's message and error logs showed no outbound requests and no errors (checked 25 and 26 Dec).
  - **Cause given by Recovr support (Larissa, 26 Dec):** Twilio error 20003 "Primary compliance profile is not approved…", i.e. no Primary Customer Profile in Trust Hub (confirmed none existed on 26 Dec). Recovr's API shows only "failed", with no provider error, so the raw response was never seen by us.
  - **What fixed it (owner, 26 Dec):** a Trust Hub **Primary Customer Profile** (Business) on the Twilio account. Once it was in place, sends worked with no change in Recovr. That fits the 20003 cause Recovr gave.
  - **Verified:** Kings Park text delivered on channel 102484 at 11:16pm AEDT 26 Dec (first delivered Recovr send since the transfer). Still to check: one Cecil Hills test text on a phone, and the first automated workflow send (8am queue).
  - **Follow-up:** failed texts are not resent (Recovr confirmed). Leads from 22-26 Dec who got no text need contacting by hand (8 at Kings Park, 1 at Cecil Hills). Calls to both 0485 numbers still reach Twilio's demo page (separate voice setting, to fix).
  - **Lesson:** the regulatory bundle covers holding the numbers, not sending. Any new Twilio account needs an approved Trust Hub Primary Customer Profile before API sends work. Sends refused before a message is created don't show in Twilio's logs, so when texts fail, ask the CRM for the raw Twilio API response (HTTP status, code, message, Account SID) first.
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
- **Order matters:** add the domains in Vercel *before* the merge. Indexing is decided at build time from Vercel's production domain, so a build made before the domains exist launches noindexed and needs a redeploy.
- [x] Vercel settings re-checked 25 Dec (owner, read only): both Recovr tokens Production + locked, `NEXT_PUBLIC_GA4_ID` = `G-5CXZSXGN77`, no `ALLOW_INDEXING` / `NEXT_PUBLIC_SITE_URL` / pixel / PD Wise / `CRM_WEBHOOK_URL` set, Production branch `main`, Deployment Protection on Standard (previews only), Node 24.x.
- [x] Vercel > Domains (25 Dec): `www.reformdpilates.com.au` primary (Production) and `reformdpilates.com.au` 308 redirect to www, added with Vercel's recommended option. Records Vercel asks for: `@` A `216.150.1.1`; `www` CNAME `8eb8cb68f8f4f0b4.vercel-dns-017.com` (resolves to Vercel). No TXT verification needed; no CAA record on the domain.
- [x] Merge the PR into `main` (owner's go, 25 Dec). Vercel builds Production. Don't change GoDaddy until that build shows Ready, or visitors briefly get the old April build.
- **Known at launch (25 Dec), fixed 26 Dec:** Recovr's automatic texts were failing at both studios after the number transfer; see "SMS on Reformd's Twilio" in the top section. Staff contacted leads by hand meanwhile.
- [ ] Indexing is automatic (`lib/site-env.ts`, 16 Dec): it turns on only for a production build whose Vercel production domain is reformdpilates.com.au, so a vercel.app copy is never indexed. Do NOT set `ALLOW_INDEXING` unless you need to force it (`true`/`false`, production only; previews are always blocked). After the first production build on the real domain, check `/robots.txt` shows `Allow: /`. Confirm `NEXT_PUBLIC_GA4_ID` from section 3 is there too.
- [x] **LIVE 25 Dec 2026, ~9:30pm AEDT.** GoDaddy changed (owner, via delegate access): the four Squarespace `@` A records replaced by `216.150.1.1`; `www` CNAME now `8eb8cb68f8f4f0b4.vercel-dns-017.com` (both TTL 600s). The other 41 records (MX, TXT, mail/DKIM/DMARC, chintro, kpintro, cecilbirthday, cecilopenweek, kpopenweek and their www variants) unchanged; before/after screenshots and CSV kept by the owner as the rollback. Let's Encrypt certificate issued ~3 min after the switch. `verify-launch` against the real domain: **116/116** (production mode); robots `Allow: /`, robots meta `index, follow`, GA4 tag present, apex 308s to www, chintro and kpintro still 200, /49ch and /49kp redirect to the right $49 offers.
- [x] **GoDaddy** (original step, done as above) > My Products > reformdpilates.com.au > DNS:
  1. **Screenshot every record first.** That screenshot is the rollback.
  2. Change **only** the website records to the values Vercel shows: remove **all four** `@` A records pointing at Squarespace (a leftover one sends some visitors to the old site) and add Vercel's; change the `www` CNAME from `ext-cust.squarespace.com` to Vercel's. If GoDaddy has domain Forwarding switched on, turn it off.
  3. **Do not touch** `chintro`, `kpintro`, `kingspark`, `cecilbirthday` or any other subdomain: those are the live Meta ad landing pages. **Do not touch** MX or TXT records (email, verification). **Do not change nameservers.**
- [ ] Wait for Vercel > Domains to show both domains as Valid with SSL issued (usually minutes).
- [ ] Run `node scripts/verify-launch.mjs https://www.reformdpilates.com.au`. Every check must pass (includes the legacy redirects: /home, /book, /coming-soon, /cecil-hills, /kings-park, /pricing-cecil-hills, /pricing-kings-park).
- [ ] GA4 > Reports > Realtime: open the site on your phone, tap a Mindbody link, and confirm the visit and `mindbody_click` appear. Submit one test lead and confirm `generate_lead` and `intro_offer_checkout`.
- [ ] GA4 > Admin > Events: mark `generate_lead` and `intro_offer_checkout` as **key events** (they show up to mark once they've fired once).
- [ ] Linktree: point the Instagram bio links straight at the new pages (`/studios/...`, `/schedule/...`) instead of relying on redirects.
- [ ] Check the ad landing pages still load: chintro, kpintro (and cecilbirthday, kingspark if in use), and that a test entry still reaches Recovr.
- [ ] Keep the Squarespace site available (unpublished, not deleted) for 2-3 weeks: it is the DNS rollback. All 16 pages in its sitemap (checked 25 Dec) are served or permanently redirected by the new site. Before cancelling, check in Squarespace: Google Workspace billing (email must not be billed through Squarespace), any domains, gift cards/orders, and export contacts, form submissions and any images worth keeping. Then cancel the Squarespace site plan. The domain is in GoDaddy, so cancelling Squarespace doesn't affect it; confirm in GoDaddy that the domain is listed there before cancelling.
- **Rollback:** a bad deploy: Vercel > Deployments > previous one > Instant Rollback (seconds). A wider problem: restore the screenshotted DNS records (minutes, up to about an hour).

## 5. After launch
- [ ] Google Search Console (already verified in 1c): submit `https://www.reformdpilates.com.au/sitemap.xml`, then watch Pages and 404 reports daily for two weeks. Any old URL with a 404 gets a redirect in `next.config.mjs`.
- [ ] Google Business Profiles: website links point to the matching studio page; hours match the site.
- [ ] Monthly: compare GA4 `intro_offer_checkout` and `generate_lead` with Mindbody intro-offer sales and Recovr leads per studio. The gap between checkouts started and intro sales is the Mindbody checkout drop-off.
- [ ] **Studio pages and home $49 buttons changed 27 Dec (PR #15). Measure for 2 weeks, both studios together, against the 2 weeks before:**
  - What changed:
    - Desktop studio hero: "Buy 4 classes for $49" goes straight to checkout, with no inline form.
    - Phones: Claim opens the form in place, then goes to checkout.
    - A 20-second offer pop-up on both studio pages, with that studio fixed.
    - The home $49 buttons open the details form instead of Mindbody.
  - What to compare in GA4: `offer_popup_open` (trigger), `offer_form_open`, `generate_lead`, `intro_offer_checkout`.
  - What to compare outside GA4: Mindbody $49 sales per studio and Recovr website leads.
  - Update 27 Dec (PR #18):
    - The home $49 buttons go straight to checkout on desktop. On phones they open the form, which then goes to checkout. A $49 button tapped anywhere goes to checkout after the details.
    - Only the timed pop-up (timer, scroll, exit) texts the link instead.
    - 29 Dec (PR #21): on desktop, the studio pages' top $49 button also opens the details form, then goes to checkout (it used to go straight to Mindbody).
    - 29 Dec (PR #22, owner): every $49 offer on desktop and phone (home, studio pages, phone booking bar, pricing intro card, schedule, contact) opens the pop-up form, then goes to that studio's checkout. The in-place studio form is gone. Plain Mindbody links remain as the no-JavaScript fallback. Only the timed pop-up still texts the link.
    - All forms ask for full name. The first word goes to Recovr `first_name` (SMS greetings unchanged) and the rest to `last_name`.
- [ ] Monthly: Search Console queries vs the `CLAUDE.md` query table. Fix any query landing on the wrong page.
- [ ] Bing Webmaster Tools: import the site from Search Console (one click), submit `/sitemap.xml`. Bing's index also feeds ChatGPT search and Copilot answers.
- [ ] Check `/llms.txt` loads on the live domain (it's generated from `lib/constants.ts`, so it updates itself when prices or times change).
- [ ] Re-run the schema check after any image or page change: every JSON-LD block should parse and every image it references should load (Schema Markup Validator: validator.schema.org).
- [ ] **Meta intro landing pages (preview, 28 Dec):** rebuilt at `/intro/cecil-hills`, `/intro/cecil-hills/thank-you`, `/intro/kings-park`, `/intro/kings-park/thank-you`. Preview only: noindex, form does not submit, thank-you does not fire Lead. Do not point chintro/kpintro DNS or ads here until the owner approves merge, Recovr follow-up, and Meta conversion changes. Live WordPress pages stay as they are.
- [ ] **Cecil Hills form-first example (preview, 28 Dec):** `/intro/cecil-hills/form` shows the lead form on the first screen, like the current Point Dot page. The buy-first routes above are unchanged so both versions can be compared. Preview only: the form does not create a lead.
- [ ] **Cecil Hills form-right example (preview, 28 Dec):** `/intro/cecil-hills/form-right` keeps the form on the first screen, puts the form on the right on desktop, and uses the Point Dot Cecil Hills wording. Earlier intro routes are unchanged. Preview only: the form does not create a lead.
- [ ] **Intro v2 (preview, 30 Dec):** `/intro/cecil-hills/v2` and `/intro/kings-park/v2` are image-led claim pages. The CTA opens that studio’s Mindbody intro checkout. Earlier intro routes are unchanged. Preview only, noindex.
- [ ] **Intro v3 (preview, 30 Dec):** `/intro/cecil-hills/v3` and `/intro/kings-park/v3` keep the v2 photos and short lines, with the lead form on the first screen. The form is a preview stub: it does not send details to Recovr or any live endpoint. A valid submit opens the existing studio thank-you page. Earlier intro routes, including v2, are unchanged. Preview only, noindex.
- [ ] **Intro v4 (preview, 30 Dec):** `/intro/cecil-hills/v4` and `/intro/kings-park/v4` follow the Point Dot section order and headings, with the preview lead form on the first screen. “New clients only · No lock-in” appears once, in the hero. The form does not send details to Recovr or any live endpoint. A valid submit opens the existing studio thank-you page. Earlier intro routes, including v2 and v3, are unchanged. Preview only, noindex.

## Contact form (29 Dec, PR #24)
- [ ] **Owner, in Resend (resend.com, free plan). Not started as of 29 Dec, 11:15pm. DNS is on GoDaddy:**
  - [ ] create an account;
  - [ ] add the domain `reformdpilates.com.au` and add the DNS records Resend shows. They sit on a `send` subdomain and don't touch your existing email;
  - [ ] create an API key.
- [ ] **In Vercel → Settings → Environment Variables (Production):** set `RESEND_API_KEY`, then redeploy. The form on `/contact#message` only appears once the key is set. It emails the chosen studio (cecilhills@ / kingspark@), with the visitor as reply-to. GA4 event: `contact_form_submit`.

## Leads sheet (29 Dec)
- [x] Created the Google Sheet "Reformd leads and purchases (from Recovr)" in the owner's Drive. The script is in `tools/leads-sheet/`.
- [x] Owner set it up on 29 Dec 2026 with **v4** of the script (now in `tools/leads-sheet/Code.gs`). It only adds and updates rows, and only for website leads since go-live. The 571 earlier leads are in the "Old leads" tab.
- [ ] Confirm the first automatic hourly run worked: check "Last refreshed" on the Summary tab.
- [x] GA4: `generate_lead` and `intro_offer_checkout` were marked as key events by the owner on 29 Dec.

