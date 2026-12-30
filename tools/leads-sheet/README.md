# Reformd leads sheet (Google Sheets + Recovr)

Google Sheet: **Reformd leads and purchases (from Recovr)** in the owner's Drive. It's live and refreshes every hour.
`Code.gs` here is **v4**, the version running in the sheet. Never paste an older version: v1 cleared the tabs on every refresh.

## What it shows
- **Leads included:** only leads from the new website's own forms, from go-live onwards.
  - Go-live was 25 Dec 2026 at about 9:30pm Sydney time. The script's cutoff, `GO_LIVE`, is 9:00pm.
  - It recognises website leads because their Recovr form name starts with **"Website"**.
  - Leads from Point Dot's Meta ad pages (chintro and kpintro) are not included.
- **Tabs:**
  - **All Leads**, **Cecil Hills** and **Kings Park**: one row per enquiry, newest at the bottom.
  - **Summary**: counts per studio, since go-live and for the last 30 days. Each person counts once, even if they enquired more than once.
  - **Old leads**: the 571 leads from before go-live. The script never touches this tab.
  - **Meta ads since 1 Nov**: only Meta ad leads from 1 Nov 2026, from both studios. That means the Point Dot ad pages (form name "Meta ad page: …") and Meta lead forms.
    - Columns: Lead came in, Name, Phone, Email, Studio, Bought intro (Yes with the date, or No), Membership (Yes with the package and date, or No), Value.
    - Lead ID and Sync are hidden columns. Don't delete them: the script uses them to match each lead to its row.
    - Recovr only holds what it was sent. Kings Park Meta leads start in December, when the ad pages were connected to Recovr.
  - Website leads stay in All Leads and the studio tabs. Leads added by hand or imported are only in Old leads.

## Updating the script in the sheet
In the sheet, go to Extensions → Apps Script. Replace all of `Code.gs` with this file, then Save.
- Nothing else needs to change: the keys and the hourly refresh stay as they are.
- New tabs are created on the next refresh. Use Reformd → Refresh now to create them straight away.

## Website dependency
`lib/recovr.ts` sends every website lead to Recovr with `source_label: "Website <form>"`. The sheet looks for that "Website" prefix.
If those labels are ever renamed, change `fromNewSite()` and `channel()` in `Code.gs` at the same time. Otherwise new leads stop appearing in the sheet.

## Setup (already done 29 Dec 2026)
- **Recovr keys:** one read-only personal key per studio, made under Recovr → Account → API, with these 4 permissions:
  - `leads:read`
  - `purchases:read`
  - `clients:read`
  - `contact_details:read`

  They're stored in Apps Script → Project Settings → Script properties as `RECOVR_KEY_CECIL_HILLS` and `RECOVR_KEY_KINGS_PARK`. The website's own Recovr keys are separate and must not be changed.
- **Hourly refresh:** `setup` was run once to create it. The sheet also has a "Reformd → Refresh now" menu.
- **If a studio shows an ERROR** in the Summary notes, that studio's rows are left exactly as they were. Fix the key or its permissions, then use Refresh now.
