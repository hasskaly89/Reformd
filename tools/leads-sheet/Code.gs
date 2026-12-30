/**
 * @OnlyCurrentDoc
 *
 * Reformd leads sheet: leads from the new website's own forms (both studios), with what they bought in Mindbody since.
 * It only reads from Recovr. It never changes anything in Recovr or Mindbody.
 *
 * Tabs: Summary, All Leads, Cecil Hills, Kings Park (laid out like the Tanned Co lead sheet, newest at the bottom).
 *
 * Those tabs only get leads from the new website, from the day it went live (see GO_LIVE and fromNewSite).
 * "Meta ads since 1 Nov" has only the Meta ad leads (Point Dot ad pages and Meta lead forms) from 1 November,
 * with fewer columns: when, name, phone, email, studio, intro, membership, value.
 * The "Old leads" tab is a snapshot from before; this script never touches it.
 *
 * Nothing is wiped:
 *   - Rows are never deleted or cleared. New leads are added underneath.
 *   - A cell is only updated while it still holds what this script last put there. If someone edits it, their edit stays.
 *   - Extra columns are never touched, so add your own (e.g. Notes) to the right. Moving, sorting or filtering is fine.
 *   - Keep the "Lead ID" column and the header names: that is how a lead is matched to its row.
 *
 * Setup: Script properties RECOVR_KEY_CECIL_HILLS and RECOVR_KEY_KINGS_PARK, then run "setup" once.
 */

const API = 'https://retention-backend.recovr.com/v1';
const TZ = 'Australia/Sydney';
const DAYS_BACK = 365;
const GO_LIVE = '2026-12-25 21:00:00'; // Sydney time. The new site replaced Squarespace at about 9:30pm that night.
const STUDIOS = [
  { name: 'Cecil Hills', key: 'RECOVR_KEY_CECIL_HILLS', code: 'CH' },
  { name: 'Kings Park', key: 'RECOVR_KEY_KINGS_PARK', code: 'KP' },
];
const ALL = 'All Leads';
const NOV = 'Meta ads since 1 Nov';
const NOV_FROM = '2026-11-01';
const SYNC = 'Sync (do not edit)'; // hidden: what the script last wrote, so it can tell a person's edit from its own
const HEADER = [
  'Timestamp', 'First Name', 'Last Name', 'Email', 'Phone', 'Location', 'Source', 'Status', 'Service', 'Value',
  'Form / campaign', 'Ad', 'Recovr stage', 'Intro bought on', 'Membership', 'Membership bought on',
  'Days to first purchase', 'Lead ID', SYNC,
];
// Kept up to date as a lead moves along. Every other column is written once and only filled in if blank.
const LIVE = ['Source', 'Status', 'Service', 'Value', 'Recovr stage', 'Intro bought on', 'Membership', 'Membership bought on', 'Days to first purchase'];
const FULL = { header: HEADER, live: LIVE };
// The Meta tab. Lead ID and Sync are hidden but must stay: they match each lead to its row.
const SHORT = {
  header: ['Lead came in', 'Name', 'Phone', 'Email', 'Studio', 'Bought intro', 'Membership', 'Value', 'Lead ID', SYNC],
  live: ['Bought intro', 'Membership', 'Value'],
};

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Reformd').addItem('Refresh now', 'refresh').addItem('Set up hourly refresh', 'setup').addToUi();
}

/** Run once: makes the hourly refresh and fills the sheet. */
function setup() {
  ScriptApp.getProjectTriggers().filter((t) => t.getHandlerFunction() === 'refresh').forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('refresh').timeBased().everyHours(1).create();
  refresh();
}

function refresh() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return; // another refresh is running; two at once could add a lead twice
  try {
    refreshLocked();
  } finally {
    lock.releaseLock();
  }
}

function refreshLocked() {
  const props = PropertiesService.getScriptProperties();
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const today = new Date();
  const yearAgo = fmt(new Date(today.getTime() - (DAYS_BACK - 1) * 86400000), 'yyyy-MM-dd');
  const from = yearAgo > GO_LIVE.slice(0, 10) ? yearAgo : GO_LIVE.slice(0, 10);
  const since = yearAgo > NOV_FROM ? yearAgo : NOV_FROM; // read from here: covers both the website tabs and the Meta tab
  const to = fmt(today, 'yyyy-MM-dd');
  const known = idsWithContact(tab(book, ALL, FULL), FULL);
  const knownNov = idsWithContact(tab(book, NOV, SHORT), SHORT);
  const rows = [];
  const novRows = [];
  const notes = [];
  let failed = false;

  STUDIOS.forEach((studio) => {
    const key = (props.getProperty(studio.key) || '').trim();
    if (!key) return notes.push(`${studio.name}: no key yet (add ${studio.key} in Script properties).`);
    try {
      const all = getAll(key, '/leads', { from: since, to, limit: 200 });
      const leads = all.filter(fromNewSite);
      // Only Meta ad leads go in the Meta tab.
      const novLeads = all.filter((l) => channel(l) === 'Meta ads');
      const purchases = getAll(key, '/purchases', { sold_from: since, sold_to: to, limit: 200 });
      const byClient = {};
      purchases.forEach((p) => (byClient[p.client_id] = byClient[p.client_id] || []).push(p));
      const id = (l) => `${studio.code}-${l.id}`;
      const contacts = contactsFor(key, leads.filter((l) => !known[id(l)]).concat(novLeads.filter((l) => !knownNov[id(l)])));
      const paid = paymentsFor(key, leads.concat(novLeads).map((l) => l.client_id).filter((c, i, a) => byClient[c] && a.indexOf(c) === i), since, to);
      const make = (lead) => row(studio, lead, byClient[lead.client_id] || [], contacts[lead.client_id] || {}, paid[lead.client_id] || []);
      leads.forEach((lead) => rows.push(make(lead)));
      novLeads.forEach((lead) => novRows.push(shortRow(make(lead))));
      notes.push(`${studio.name}: ${leads.length} new website leads. ${novLeads.length} Meta ad leads since ${since} in "${NOV}".`);
    } catch (e) {
      failed = true;
      notes.push(`${studio.name}: ERROR ${e.message} (its rows are kept as they were)`);
    }
  });

  const oldestFirst = (a, b) => (a.Timestamp < b.Timestamp ? -1 : 1); // so the newest lands at the bottom
  rows.sort(oldestFirst);
  novRows.sort(oldestFirst);
  save(tab(book, ALL, FULL), rows, FULL);
  STUDIOS.forEach((s) => save(tab(book, s.name, FULL), rows.filter((r) => r.Location === s.name), FULL));
  save(tab(book, NOV, SHORT), novRows, SHORT);
  writeSummary(book, rows, notes, failed, from);
}

/** The new website names every form "Website ..." when it sends a lead to Recovr. Earlier ones were tests before launch. */
function fromNewSite(lead) {
  return /^website /i.test(lead.form_name || '') && !!lead.submitted_at && fmt(new Date(lead.submitted_at), 'yyyy-MM-dd HH:mm:ss') >= GO_LIVE;
}

/** One lead, by column name. */
function row(studio, lead, clientPurchases, contact, payments) {
  const enquired = lead.submitted_at ? new Date(lead.submitted_at) : null;
  const enquiredDay = enquired ? fmt(enquired, 'yyyy-MM-dd') : '';
  const since = clientPurchases
    .filter((p) => p.sold_on && p.sold_on >= enquiredDay && !(p.package && p.package.package_type === 'Product'))
    .sort((a, b) => (a.sold_on < b.sold_on ? -1 : 1));
  const intro = since.find((p) => p.package && (p.package.is_intro || /intro/i.test(p.package.package_type || '')));
  const member = since.find((p) => p.package && /member/i.test(p.package.package_type || ''));
  const name = (lead.name || contact.name || '').trim();
  const cut = name.indexOf(' ');
  return {
    Timestamp: enquired ? fmt(enquired, 'yyyy-MM-dd HH:mm:ss') : '',
    'First Name': cut < 0 ? name : name.slice(0, cut),
    'Last Name': cut < 0 ? '' : name.slice(cut + 1).trim(),
    Email: typedEmail(lead) || contact.email || '',
    Phone: typedPhone(lead) || contact.phone || '',
    Location: studio.name,
    Source: channel(lead),
    Status: since.length || lead.status === 'member' ? 'Purchased' : 'Pending',
    Service: since.map((p) => `${(p.package && p.package.name) || 'Package'} (${p.sold_on})`).join('; '),
    Value: since.length ? Math.round(payments.filter((p) => p.date >= enquiredDay).reduce((sum, p) => sum + p.amount, 0) * 100) / 100 : '',
    'Form / campaign': lead.form_name || lead.campaign_name || cameFrom(lead),
    Ad: lead.ad_name || '',
    'Recovr stage': { new: 'New', visited: 'Visited', member: 'Member' }[lead.status] || lead.status || '',
    'Intro bought on': intro ? intro.sold_on : '',
    Membership: member ? member.package.name || 'Membership' : '',
    'Membership bought on': member ? member.sold_on : '',
    'Days to first purchase': since[0] && enquiredDay ? Math.round((Date.parse(since[0].sold_on) - Date.parse(enquiredDay)) / 86400000) : '',
    'Lead ID': `${studio.code}-${lead.id}`,
    person: `${studio.code}-${lead.client_id || 'lead' + lead.id}`, // not a column: lets the Summary count someone who enquired twice once
  };
}

/** The same lead for the Meta tab. */
function shortRow(r) {
  const member = r.Membership ? `Yes: ${r.Membership} (${r['Membership bought on']})` : r['Recovr stage'] === 'Member' ? 'Yes (Recovr says member)' : 'No';
  return {
    Timestamp: r.Timestamp, // for sorting only
    'Lead came in': r.Timestamp,
    Name: [r['First Name'], r['Last Name']].filter(Boolean).join(' '),
    Phone: r.Phone,
    Email: r.Email,
    Studio: r.Location,
    'Bought intro': r['Intro bought on'] ? `Yes (${r['Intro bought on']})` : 'No',
    Membership: member,
    Value: r.Value,
    'Lead ID': r['Lead ID'],
  };
}

/** The number and email exactly as the person typed them on the form. */
function typed(lead, question, looksRight) {
  const a = lead.answers || {};
  const k = Object.keys(a).find((q) => question.test(q) && looksRight(String(a[q] || '')));
  return k ? String(a[k]).trim() : '';
}
function typedPhone(lead) {
  return typed(lead, /phone|mobile|number/i, (v) => v.replace(/\D/g, '').length >= 8 && !/[a-z@]/i.test(v));
}
function typedEmail(lead) {
  return typed(lead, /e-?mail/i, (v) => /\S@\S/.test(v));
}

function channel(lead) {
  const src = lead.source || '';
  if (/^website/i.test(lead.form_name || '')) return 'Website';
  if (/^meta ad/i.test(lead.form_name || '')) return 'Meta ads'; // the website's Meta ad landing pages
  if (lead.ad_traced || src === 'meta_lead_form' || src === 'click_to_message') return 'Meta ads';
  if (/^(instagram|facebook)_/.test(src) || src === 'message_enquiry') return 'Social & messages';
  return 'Other';
}

/** Recovr's own word for where a lead came from, when it has no form or campaign name. */
function cameFrom(lead) {
  const src = lead.source === 'manual' ? 'added by hand or CSV import' : (lead.source || '').replace(/_/g, ' ');
  return src ? `Recovr: ${src}${lead.backfilled ? ' (imported history)' : ''}` : '';
}

/** The tab, made if missing. Only adds headers that aren't there; never clears anything. */
function tab(book, name, layout) {
  const HEADER = layout.header;
  let sh = book.getSheetByName(name);
  const isNew = !sh;
  if (isNew) sh = book.insertSheet(name, book.getSheets().length);
  const width = sh.getLastColumn();
  const have = width ? sh.getRange(1, 1, 1, width).getValues()[0].map((h) => String(h).trim()) : [];
  const missing = HEADER.filter((h) => have.indexOf(h) < 0);
  if (missing.length) {
    const short = width + missing.length - sh.getMaxColumns();
    if (short > 0) sh.insertColumnsAfter(sh.getMaxColumns(), short);
    sh.getRange(1, width + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
  }
  if (isNew) {
    sh.setFrozenRows(1);
    sh.hideColumns(HEADER.indexOf(SYNC) + 1);
    sh.getRange('A2:A').setNumberFormat('dd/mm/yyyy hh:mm');
    if (layout === SHORT) {
      sh.hideColumns(HEADER.indexOf('Lead ID') + 1);
      sh.getRange('H2:H').setNumberFormat('$#,##0.00');
      const yes = sh.getRange('F2:G');
      sh.setConditionalFormatRules([SpreadsheetApp.newConditionalFormatRule().whenTextStartsWith('Yes').setBackground('#d4edbc').setFontColor('#11734b').setRanges([yes]).build()]);
    } else {
      const status = sh.getRange('H2:H');
      sh.setConditionalFormatRules([['Purchased', '#d4edbc', '#11734b'], ['Pending', '#e6e6e6', '#3c4043'], ['Lost', '#ffcfc9', '#b10202']].map(([text, back, font]) =>
        SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(text).setBackground(back).setFontColor(font).setRanges([status]).build()));
    }
  }
  return sh;
}

function readTab(sh, layout) {
  const data = sh.getDataRange().getValues();
  const col = {};
  data[0].forEach((h, i) => { const n = String(h).trim(); if (layout.header.indexOf(n) >= 0 && !(n in col)) col[n] = i; });
  return { data, col };
}

/** Leads already in the sheet with an email or phone, so their client record isn't looked up again. */
function idsWithContact(sh, layout) {
  const { data, col } = readTab(sh, layout);
  const out = {};
  data.slice(1).forEach((r) => { if (r[col['Lead ID']] && (r[col.Email] || r[col.Phone])) out[r[col['Lead ID']]] = true; });
  return out;
}

/** Updates the leads already there, adds the new ones underneath. */
function save(sh, rows, layout) {
  const HEADER = layout.header;
  const LIVE = layout.live;
  const { data, col } = readTab(sh, layout);
  const at = {};
  let last = 0; // last row with anything in it (an unticked checkbox doesn't count)
  data.forEach((r, i) => {
    if (r.some((v) => v !== '' && v !== false)) last = i;
    const id = i && r[col['Lead ID']];
    if (id && !(id in at)) at[id] = i;
  });
  const fresh = [];
  const edits = [];
  rows.forEach((r) => {
    const i = at[r['Lead ID']];
    if (i === undefined) return fresh.push(r);
    const now = data[i];
    let was = {};
    try { was = JSON.parse(now[col[SYNC]] || '{}'); } catch (e) {}
    const changes = HEADER.filter((h) => {
      if (h === SYNC || r[h] === '') return false;
      const cell = now[col[h]];
      if (cell === '') return !(h in was); // blank and never filled by the script; if someone blanked it, leave it
      return LIVE.indexOf(h) >= 0 && String(cell) === String(h === 'Source' && was[h] === 1 ? 'Other' : was[h]) && String(cell) !== String(r[h]);
    });
    if (changes.length) edits.push({ r, i, was, changes });
  });
  // Skip any lead that is no longer on its row (someone may have just sorted the tab). The next refresh does it.
  const idsNow = edits.length ? sh.getRange(1, col['Lead ID'] + 1, data.length, 1).getValues() : [];
  edits.filter((e) => idsNow[e.i][0] === e.r['Lead ID']).forEach(({ r, i, was, changes }) => {
    changes.forEach((h) => { was[h] = r[h]; sh.getRange(i + 1, col[h] + 1).setValue(cellValue(h, r[h])); });
    sh.getRange(i + 1, col[SYNC] + 1).setValue(JSON.stringify(was));
  });
  if (!fresh.length) return;

  const start = last + 2;
  const short = start + fresh.length - 1 - sh.getMaxRows();
  if (short > 0) sh.insertRowsAfter(sh.getMaxRows(), short);
  // Lead ID goes in last: a half-finished write is then never mistaken for a finished one.
  HEADER.filter((h) => h !== 'Lead ID').concat(['Lead ID']).forEach((h) => {
    sh.getRange(start, col[h] + 1, fresh.length, 1).setValues(fresh.map((r) => [h === SYNC ? JSON.stringify(synced(r, layout)) : cellValue(h, r[h])]));
  });
}

function synced(r, layout) {
  const out = {};
  layout.header.forEach((h) => { if (h !== SYNC && h !== 'Lead ID' && r[h] !== '') out[h] = layout.live.indexOf(h) >= 0 ? r[h] : 1; });
  return out;
}

/** Leading apostrophe = plain text in Sheets: keeps the 0 on mobiles and stops typed text running as a formula. */
function cellValue(h, v) {
  return typeof v === 'string' && v !== '' && h !== 'Timestamp' && h !== 'Lead came in' ? "'" + v : v;
}

/** Summary tab: always the same cells (A1:H...), so nothing beside or below it is touched. */
function writeSummary(book, rows, notes, failed, from) {
  const sh = book.getSheetByName('Summary') || book.insertSheet('Summary', 0);
  const out = summary(rows, from);
  const filled = sh.getRange(1, 1).getValue() !== '';
  // If a studio couldn't be read the counts would be short, so keep the last good ones and only update the notes.
  if (!failed || !filled) sh.getRange(1, 1, out.length, 8).setValues(out);
  const foot = [['Notes'], [`Last tried ${fmt(new Date(), 'd MMM yyyy, h:mm a')}`]].concat(notes.map((n) => [n]),
    [['Counts are people: someone who enquired twice counts once. "Visited" counts visitors and members. Value and Paid are the sales Mindbody marked as paid since the person enquired. Blank Value = no purchase found.']]);
  sh.getRange(out.length + 1, 1, foot.length, 1).setValues(foot);
}

function summary(rows, from) {
  const cutoff30 = fmt(new Date(Date.now() - 29 * 86400000), 'yyyy-MM-dd');
  const blank = ['', '', '', '', '', '', '', ''];
  const out = [['Reformd leads from the new website (Mindbody purchases synced by Recovr)', '', '', '', '', '', '', ''],
    ['Last refreshed', fmt(new Date(), 'd MMM yyyy, h:mm a'), '', '', '', '', '', ''], blank];
  [[`Since ${from}`, ''], ['Last 30 days', cutoff30]].forEach(([title, since]) => {
    out.push([title, 'Studio', 'Leads', 'Bought intro', 'Visited', 'Became member', 'Lead to member %', 'Paid ($)']);
    STUDIOS.map((s) => s.name).concat(['Both']).forEach((st) => {
      const r = rows.filter((x) => (st === 'Both' || x.Location === st) && (!since || x.Timestamp.slice(0, 10) >= since));
      // Each person counts once, even if they enquired more than once.
      const people = (test) => Object.keys(r.reduce((m, x) => (test(x) ? ((m[x.person] = 1), m) : m), {})).length;
      const leads = people(() => true);
      const members = people((x) => x['Recovr stage'] === 'Member');
      const paid = {};
      r.forEach((x) => (paid[x.person] = Math.max(paid[x.person] || 0, x.Value || 0)));
      out.push(['Website', st, leads, people((x) => x['Intro bought on']), people((x) => x['Recovr stage'] !== 'New'), members, leads ? Math.round((members / leads) * 1000) / 10 : 0, Object.keys(paid).reduce((sum, k) => sum + paid[k], 0)]);
    });
    out.push(blank);
  });
  return out;
}

/** Contact details from the client record, only for leads who didn't type both on the form. */
function contactsFor(key, leads) {
  const ids = [];
  leads.forEach((l) => {
    if (l.client_id && ids.indexOf(l.client_id) < 0 && !(typedPhone(l) && typedEmail(l))) ids.push(l.client_id);
  });
  const out = {};
  for (let i = 0; i < ids.length; i += 40) {
    if (i) Utilities.sleep(4500); // Recovr allows 600 requests a minute per key
    const batch = ids.slice(i, i + 40);
    const res = UrlFetchApp.fetchAll(batch.map((id) => req(key, `/clients/${id}`)));
    res.forEach((r, j) => {
      if (r.getResponseCode() === 200) {
        const c = JSON.parse(r.getContentText()).data || {};
        out[batch[j]] = { name: c.name, phone: c.phone, email: c.email };
      }
    });
  }
  return out;
}

/**
 * What each buyer paid, by client. Recovr gets no list price for most of our packages, so this is the amount on
 * Mindbody's own sale records ("paid" ones), which includes each weekly membership payment as it goes through.
 */
function paymentsFor(key, ids, from, to) {
  const out = {};
  const url = (id, cursor) => `/payments?client_id=${id}&status=paid&from=${from}&to=${to}&limit=200` + (cursor ? `&cursor=${encodeURIComponent(cursor)}` : '');
  for (let i = 0; i < ids.length; i += 40) {
    if (i) Utilities.sleep(4500);
    const batch = ids.slice(i, i + 40);
    UrlFetchApp.fetchAll(batch.map((id) => req(key, url(id)))).forEach((r, j) => {
      let body = r.getResponseCode() === 200 ? JSON.parse(r.getContentText()) : call(key, url(batch[j]));
      let all = body.data || [];
      while (body.next_cursor) {
        body = call(key, url(batch[j], body.next_cursor));
        all = all.concat(body.data || []);
      }
      out[batch[j]] = all.filter((p) => p.status === 'paid' && p.kind !== 'derived' && p.date);
    });
  }
  return out;
}

function getAll(key, path, params) {
  const all = [];
  let cursor = null;
  for (let page = 0; page < 100; page++) {
    const q = Object.assign({}, params, cursor ? { cursor } : {});
    const body = call(key, path + '?' + Object.keys(q).map((k) => k + '=' + encodeURIComponent(q[k])).join('&'));
    (body.data || []).forEach((x) => all.push(x));
    cursor = body.next_cursor;
    if (!cursor) break;
  }
  if (cursor) throw new Error(`too many pages on ${path}; not everything was read.`);
  return all;
}

function call(key, pathAndQuery) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const r = UrlFetchApp.fetch(req(key, pathAndQuery).url, req(key, pathAndQuery));
    const code = r.getResponseCode();
    if (code === 200) return JSON.parse(r.getContentText());
    if (code === 429 || code >= 500) { Utilities.sleep(2000 * (attempt + 1)); continue; }
    let msg = '';
    try { msg = (JSON.parse(r.getContentText()).error || {}).message || ''; } catch (e) {}
    if (code === 401) throw new Error('the Recovr key was refused (401). Check it was pasted in full.');
    if (code === 403) throw new Error(`the key is missing a permission for ${pathAndQuery.split('?')[0]} (403). ${msg}`);
    throw new Error(`Recovr ${code} on ${pathAndQuery.split('?')[0]}. ${msg}`);
  }
  throw new Error('Recovr kept rate-limiting or failing; it will try again next hour.');
}

function req(key, pathAndQuery) {
  return { url: API + pathAndQuery, method: 'get', headers: { Authorization: 'Bearer ' + key, Accept: 'application/json' }, muteHttpExceptions: true };
}

function fmt(d, pattern) {
  return Utilities.formatDate(d, TZ, pattern);
}
