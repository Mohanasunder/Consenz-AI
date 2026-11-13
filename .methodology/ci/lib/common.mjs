// Shared helpers for the SDLC CI checks. Node.js built-ins only, so the checks
// run in any project whatever its stack.

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

export const TEST_ID = /(TC-\d{3,}\.\d+[a-z]?|CT-\d{2,}|JT-F\d{2,}-(?:MVP|R\d+)|NFR-\d{2,}|CH-\d{3,})/g;
export const LOCKED_TEST_DIRS = ['tests/acceptance', 'tests/contract', 'tests/journey', 'tests/nfr', 'tests/characterization'];
export const OPEN_STATUSES = new Set(['open', 'paused']);

/** A result collects what one check found. Errors fail the build. */
export function newResult(check) {
  return { check, errors: [], warnings: [], notes: [] };
}

export function toPosix(p) {
  return p.split(sep).join('/');
}

export function readText(path) {
  return existsSync(path) ? readFileSync(path, 'utf8') : null;
}

export function readJson(path) {
  const text = readText(path);
  if (text === null) return null;
  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Error(`${path} is not valid JSON: ${e.message}`);
  }
}

/**
 * The hash rule for locked files: SHA-256 of the file content with Windows
 * line endings turned into Unix ones, so a checkout on Windows gives the
 * same hash as one on Linux. The orchestrator uses `sdlc-check hash` to
 * compute the hashes it writes, so both sides apply the same rule.
 */
export function hashContent(buf) {
  const text = Buffer.isBuffer(buf) ? buf.toString('binary') : String(buf);
  const normalised = text.replace(/\r\n/g, '\n');
  return createHash('sha256').update(Buffer.from(normalised, 'binary')).digest('hex');
}

export function hashFile(path) {
  return hashContent(readFileSync(path));
}

export function walkFiles(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

/** Test files in the locked test folders (journey helpers excluded). */
export function lockableTestFiles(root) {
  const files = [];
  for (const d of LOCKED_TEST_DIRS) {
    for (const f of walkFiles(join(root, d))) {
      const rel = toPosix(relative(root, f));
      if (rel.startsWith('tests/journey/helpers/')) continue;
      const base = rel.split('/').pop();
      if (base === '.gitkeep' || /^readme\.md$/i.test(base)) continue;
      files.push(rel);
    }
  }
  return files.sort();
}

// ---------- git ----------

export function git(root, args, { allowFail = false } = {}) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch (e) {
    if (allowFail) return null;
    throw new Error(`git ${args.join(' ')} failed: ${e.stderr || e.message}`);
  }
}

/** Resolve the comparison point: the merge base of --base and HEAD. */
export function resolveBase(root, base) {
  if (!base || /^0+$/.test(base)) return null;
  const mb = git(root, ['merge-base', base, 'HEAD'], { allowFail: true });
  if (mb) return mb;
  return git(root, ['rev-parse', '--verify', `${base}^{commit}`], { allowFail: true });
}

/** A file's content at a commit, or null if it did not exist there. */
export function gitShow(root, ref, relPath) {
  if (!ref) return null;
  return git(root, ['show', `${ref}:${toPosix(relPath)}`], { allowFail: true });
}

export function gitShowJson(root, ref, relPath) {
  const text = gitShow(root, ref, relPath);
  if (text === null) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// ---------- events ----------

export function eventNumber(id) {
  const m = /^EV-(\d{5})$/.exec(id || '');
  return m ? Number(m[1]) : -1;
}

export function indexEvents(events) {
  const byId = new Map();
  for (const ev of events || []) byId.set(ev.id, ev);
  return byId;
}

export function eventsAfter(events, id) {
  const n = eventNumber(id);
  return (events || []).filter((ev) => eventNumber(ev.id) > n);
}

/** Events that clear a pending entry: acceptance, unlock with pending removed, or a green nightly run. */
export function clearingEvents(events, testId) {
  return (events || []).filter((ev) => {
    const d = ev.details || {};
    if (ev.type === 'acceptance') return (d.pending_cleared || []).includes(testId);
    if (ev.type === 'nightly-run') return d.result === 'green' && (d.pending_cleared || []).includes(testId);
    if (ev.type === 'unlock') return ev.actor?.kind === 'human' && (d.unlocks || []).some((u) => u.test_id === testId && u.pending_removed);
    return false;
  });
}

/** Unlock events naming a file. Only a person can approve an unlock, whatever the review tier. */
export function unlocksOfFile(events, path) {
  return (events || []).filter((ev) => ev.type === 'unlock' && ev.actor?.kind === 'human' && (ev.details?.unlocks || []).some((u) => u.file === path));
}

// ---------- test annotations ----------

/** Read the @sdlc annotations in a test file. */
export function readAnnotations(text) {
  const waitsFor = [];
  const re = /@sdlc\s+waits-for:\s*(CT-\d{2,}|F-\d{2,}|NFR-\d{2,})(?:\s+release:\s*(MVP|R\d+))?/g;
  let m;
  while ((m = re.exec(text || ''))) {
    const id = m[1];
    const kind = id.startsWith('CT-') ? 'contract' : id.startsWith('F-') ? 'feature' : 'nfr';
    waitsFor.push(m[2] ? { kind, id, release: m[2] } : { kind, id });
  }
  const nightly = /@sdlc\s+nightly\b/.test(text || '');
  return { waitsFor, nightly };
}

// ---------- owner resolution ----------

/**
 * Resolve the card that owns a pending entry, from cards not yet accepted.
 * Returns { card, claimants } where card is null when unassigned.
 */
export function resolveOwner(entry, state) {
  const cards = (state?.cards || []).filter((c) => OPEN_STATUSES.has(c.status));
  const w = entry.waits_for || {};
  let claimants = [];
  if (w.kind === 'contract') {
    claimants = cards.filter((c) => (c.contracts_implemented || []).includes(w.id));
  } else if (w.kind === 'nfr') {
    claimants = cards.filter((c) => (c.nfr_tests_owned || []).includes(w.id));
  } else if (w.kind === 'feature') {
    const ofFeature = cards.filter((c) => c.feature === w.id && (!w.release || c.release === w.release) && c.kind !== 'contract-test-enabling');
    const marked = ofFeature.filter((c) => c.position_in_feature === 'last' || c.position_in_feature === 'first-and-last');
    if (marked.length) claimants = marked;
    else if (ofFeature.length) {
      const last = ofFeature.slice().sort((a, b) => cardNumber(b.card) - cardNumber(a.card))[0];
      claimants = [last];
    }
  }
  return { card: claimants.length === 1 ? claimants[0].card : null, claimants: claimants.map((c) => c.card) };
}

export function cardNumber(id) {
  const m = /(\d+)$/.exec(id || '');
  return m ? Number(m[1]) : -1;
}

// ---------- markdown ----------

export function frontMatter(md) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(md || '');
  const out = {};
  if (!m) return out;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*?)\s*(?:#.*)?$/.exec(line);
    if (kv) out[kv[1]] = kv[2];
  }
  return out;
}

/** The text of a section whose heading starts with the given prefix (e.g. "## 4."), up to the next heading of the same or higher level. */
export function section(md, headingPrefix) {
  const lines = (md || '').split(/\r?\n/);
  const level = headingPrefix.match(/^#+/)[0].length;
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith(headingPrefix)) {
      start = i + 1;
      break;
    }
  }
  if (start < 0) return null;
  let end = lines.length;
  for (let i = start; i < lines.length; i++) {
    const h = /^(#+)\s/.exec(lines[i]);
    if (h && h[1].length <= level) {
      end = i;
      break;
    }
  }
  return lines.slice(start, end).join('\n');
}

/** Parse the markdown tables in a block of text. Each row becomes an object keyed by lower-case header text. */
export function tables(text) {
  const out = [];
  const lines = (text || '').split(/\r?\n/);
  let i = 0;
  while (i < lines.length) {
    if (/^\s*\|/.test(lines[i]) && i + 1 < lines.length && /^\s*\|\s*:?-{3,}/.test(lines[i + 1])) {
      const headers = splitRow(lines[i]).map((h) => h.toLowerCase().replace(/`/g, '').trim());
      const rows = [];
      i += 2;
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        const cells = splitRow(lines[i]);
        const row = {};
        headers.forEach((h, k) => (row[h] = (cells[k] || '').trim()));
        row._cells = cells;
        rows.push(row);
        i++;
      }
      out.push({ headers, rows });
    } else i++;
  }
  return out;
}

function splitRow(line) {
  const t = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return t.split('|').map((c) => c.trim());
}

/** Find a column by a header test. */
export function col(row, test) {
  if (typeof test === 'string' && test in row) return row[test];
  for (const k of Object.keys(row)) {
    if (k === '_cells') continue;
    if (typeof test === 'string' ? k.startsWith(test) : test.test(k)) return row[k];
  }
  return undefined;
}

export function isPlaceholder(cell) {
  const c = (cell || '').trim();
  return c === '' || c.startsWith('<') || c === '—' || c === '-' || c === 'n/a' || /^not applicable/i.test(c);
}
