# Reformd leads sheet (Google Sheets + Recovr)

Google Sheet: **Reformd leads and purchases (from Recovr)** in the owner's Drive.
It fills itself every hour from Recovr. Recovr already syncs Mindbody, so the sheet shows each lead's status and what they bought in Mindbody after enquiring.
It only reads. It changes nothing in Recovr or Mindbody, and the website is not involved.

## Tabs
- **Summary:** for each channel and studio, over the last 12 months and the last 30 days:
  - leads;
  - leads who bought the intro;
  - leads who visited;
  - leads who became members;
  - the lead-to-member %.
  It also shows the time of the last refresh and any errors.
- **Meta ads, Website, Social & messages, Other:** one row per enquiry, newest first. Each row has:
  - when they enquired, the studio, name, mobile and email;
  - source, form or campaign, and ad;
  - status (New, Visited or Member);
  - whether they bought the intro, and when;
  - membership and when it was bought;
  - days to first purchase;
  - everything bought since enquiring, and its list price.

## Channel rules
- **Website:** the Recovr form name starts with "Website" (the site's $49 pop-up).
- **Meta ads:** Recovr traced the lead to a Meta ad, or it came from a Meta lead form or a click-to-message ad.
- **Social & messages:** Instagram or Facebook comments and DMs, and new people who messaged the studio.
- **Other:** everything else, such as manual entries, CSV imports, booking-system profiles and webhooks.

## Setup (once, about 5 minutes)
1. **In Recovr, make one read-only key per studio:** Account → API → new key. Tick only these permissions:
   - `leads:read`
   - `purchases:read`
   - `clients:read`
   - `contact_details:read`

   Do this once at Cecil Hills and once at Kings Park. Don't reuse the website's keys.
2. **Paste the script:** open the sheet, then Extensions → Apps Script. Delete what's there, paste `Code.gs`, and Save.
3. **Add the keys:** Project Settings (gear) → Script properties → Add:
   - `RECOVR_KEY_CECIL_HILLS` = the Cecil Hills key
   - `RECOVR_KEY_KINGS_PARK` = the Kings Park key
4. **Start it:** back in the editor, choose `setup` and press Run. Google asks for permission: choose your account, then Allow. If Google warns that the app isn't verified, click Advanced, then "Go to (project)", because it's your own script.
5. **Check it worked:** the tabs fill in and Summary shows "Last refreshed". From then on it refreshes every hour. There's also a "Reformd → Refresh now" menu in the sheet.

## Notes
- The sheet holds names, phones and emails. Keep it private, and share it only with staff who need it.
- Prices are Mindbody list prices, not what was actually paid, because Recovr doesn't report discounts.
- If Summary shows an error such as "missing a permission (403)", recreate that studio's key with the four permissions above.
