/**
 * Reformd leads sheet: every lead from Recovr (both studios) with what they bought in Mindbody since.
 * Recovr already syncs Mindbody, so this reads Recovr only. It never changes anything in Recovr or Mindbody.
 *
 * Setup (once, about 5 minutes) is in tools/leads-sheet/README.md:
 *   1. Extensions -> Apps Script, paste this file, save.
 *   2. Project Settings -> Script properties: RECOVR_KEY_CECIL_HILLS and RECOVR_KEY_KINGS_PARK
 *      (Recovr -> Account -> API, one read-only key per studio: leads:read, purchases:read,
 *      clients:read, contact_details:read).
 *   3. Run "setup" once and click Allow. It then refreshes every hour by itself.
 *
 * Tabs: Summary, then one tab per channel (Meta ads, Website, Social & messages, Other).
 * Each tab is rewritten on every refresh, so don't type in them; add notes in your own tab.
 */

const API = 'https://retention-backend.recovr.com/v1';
const TZ = 'Australia/Sydney';
const DAYS_BACK = 365;
const STUDIOS = [
  { name: 'Cecil Hills', key: 'RECOVR_KEY_CECIL_HILLS' },
  { name: 'Kings Park', key: 'RECOVR_KEY_KINGS_PARK' },
];
const CHANNELS = ['Meta ads', 'Website', 'Social & messages', 'Other'];
const HEADER = [
  'Enquired', 'Studio', 'Name', 'Mobile', 'Email', 'Channel', 'Source', 'Form / campaign', 'Ad',
  'Status', 'Bought intro', 'Intro bought on', 'Membership', 'Membership bought on', 'Days to first purchase',
  'Purchases since enquiry', 'What they bought', 'List price of purchases ($)',
];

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
  const props = PropertiesService.getScriptProperties();
  const today = new Date();
  const from = fmt(new Date(today.getTime() - (DAYS_BACK - 1) * 86400000), 'yyyy-MM-dd');
  const to = fmt(today, 'yyyy-MM-dd');
  const rows = [];
  const notes = [];

  STUDIOS.forEach((studio) => {
    const key = (props.getProperty(studio.key) || '').trim();
    if (!key) return notes.push(`${studio.name}: no key yet (add ${studio.key} in Script properties).`);
    try {
      const leads = getAll(key, '/leads', { from, to, limit: 200 });
      const purchases = getAll(key, '/purchases', { sold_from: from, sold_to: to, limit: 200 });
      const byClient = {};
      purchases.forEach((p) => (byClient[p.client_id] = byClient[p.client_id] || []).push(p));
      const contacts = contactsFor(key, leads);
      leads.forEach((lead) => rows.push(row(studio.name, lead, byClient[lead.client_id] || [], contacts[lead.client_id] || {})));
      notes.push(`${studio.name}: ${leads.length} leads, ${purchases.length} purchases read.`);
    } catch (e) {
      notes.push(`${studio.name}: ERROR ${e.message}`);
    }
  });

  rows.sort((a, b) => (a[0] < b[0] ? 1 : -1)); // newest first
  const book = SpreadsheetApp.getActiveSpreadsheet();
  CHANNELS.forEach((ch) => write(book, ch, [HEADER].concat(rows.filter((r) => r[5] === ch))));
  write(book, 'Summary', summary(rows, notes), true);
}

/** One sheet row for one lead. */
function row(studioName, lead, clientPurchases, contact) {
  const enquiredDay = lead.submitted_at ? fmt(new Date(lead.submitted_at), 'yyyy-MM-dd') : '';
  const since = clientPurchases
    .filter((p) => p.sold_on && p.sold_on >= enquiredDay)
    .sort((a, b) => (a.sold_on < b.sold_on ? -1 : 1));
  const intro = since.find((p) => p.package && (p.package.is_intro || /intro/i.test(p.package.package_type || '')));
  const member = since.find((p) => p.package && /member/i.test(p.package.package_type || ''));
  const first = since[0];
  const answers = lead.answers || {};
  const pick = (re) => Object.keys(answers).filter((k) => re.test(k)).map((k) => answers[k])[0] || '';
  return [
    lead.submitted_at ? fmt(new Date(lead.submitted_at), 'yyyy-MM-dd HH:mm') : '',
    studioName,
    lead.name || contact.name || '',
    contact.phone || pick(/phone|mobile/i),
    contact.email || pick(/e-?mail/i),
    channel(lead),
    lead.source || '',
    lead.form_name || lead.campaign_name || '',
    lead.ad_name || '',
    { new: 'New', visited: 'Visited', member: 'Member' }[lead.status] || lead.status || '',
    intro ? 'Yes' : 'No',
    intro ? intro.sold_on : '',
    member ? member.package.name : '',
    member ? member.sold_on : '',
    first && enquiredDay ? Math.round((Date.parse(first.sold_on) - Date.parse(enquiredDay)) / 86400000) : '',
    since.length,
    since.map((p) => `${p.package ? p.package.name : 'Package'} (${p.sold_on})`).join('; '),
    since.reduce((sum, p) => sum + (typeof p.list_price === 'number' ? p.list_price : 0), 0) || '',
  ];
}

function channel(lead) {
  const src = lead.source || '';
  if (/^website/i.test(lead.form_name || '')) return 'Website';
  if (lead.ad_traced || src === 'meta_lead_form' || src === 'click_to_message') return 'Meta ads';
  if (/^(instagram|facebook)_/.test(src) || src === 'message_enquiry') return 'Social & messages';
  return 'Other';
}

/** Summary tab: per channel and studio, last 12 months and last 30 days. */
function summary(rows, notes) {
  const cutoff30 = fmt(new Date(Date.now() - 29 * 86400000), 'yyyy-MM-dd');
  const out = [['Reformd leads, from Recovr (Mindbody purchases synced by Recovr)', '', '', '', '', '', ''],
    ['Last refreshed', fmt(new Date(), 'd MMM yyyy, h:mm a'), '', '', '', '', ''], ['', '', '', '', '', '', '']];
  [['Last 12 months', ''], ['Last 30 days', cutoff30]].forEach(([title, since]) => {
    out.push([title, 'Studio', 'Leads', 'Bought intro', 'Visited', 'Became member', 'Lead to member %']);
    CHANNELS.concat(['All channels']).forEach((ch) => {
      ['Cecil Hills', 'Kings Park', 'Both'].forEach((st) => {
        const r = rows.filter((x) => (ch === 'All channels' || x[5] === ch) && (st === 'Both' || x[1] === st) && (!since || x[0].slice(0, 10) >= since));
        if (!r.length && st !== 'Both') return;
        const members = r.filter((x) => x[9] === 'Member').length;
        out.push([ch, st, r.length, r.filter((x) => x[10] === 'Yes').length, r.filter((x) => x[9] !== 'New').length, members, r.length ? Math.round((members / r.length) * 1000) / 10 : 0]);
      });
    });
    out.push(['', '', '', '', '', '', '']);
  });
  out.push(['Notes', '', '', '', '', '', '']);
  notes.forEach((n) => out.push([n, '', '', '', '', '', '']));
  out.push(['"Visited" counts visitors and members. Prices are Mindbody list prices, not what was paid.', '', '', '', '', '', '']);
  return out;
}

function write(book, name, values, first) {
  const sh = book.getSheetByName(name) || book.insertSheet(name, first ? 0 : book.getSheets().length);
  sh.clearContents();
  if (values.length) sh.getRange(1, 1, values.length, values[0].length).setValues(values);
  if (!first) {
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, values[0].length).setFontWeight('bold');
  }
}

/** Contact details from the client record, for leads whose answers don't carry them. */
function contactsFor(key, leads) {
  const ids = [];
  leads.forEach((l) => {
    const a = JSON.stringify(l.answers || {});
    if (l.client_id && ids.indexOf(l.client_id) < 0 && !(/@/.test(a) && /\d{8}/.test(a))) ids.push(l.client_id);
  });
  const out = {};
  for (let i = 0; i < ids.length; i += 40) {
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
