#!/usr/bin/env node
/** Offline examples. Never print a private report when checking a pasted reply. */
import { readFileSync } from 'node:fs';
import { readReply, matchCard, makeShareText, readShare, makeShareUrl } from '../public/core.mjs';

const local = rel => JSON.parse(readFileSync(new URL('../' + rel, import.meta.url), 'utf8'));
const base = 'https://yuxuan6426.github.io/CountyUkiyoe-Play/';
const roles = local('public/roles.json');
const examples = local('examples/market.json');
const [task, arg, ...extra] = process.argv.slice(2);
const check = (value, reason) => { if (!value) throw new Error(reason); };

function allCards() {
  const catalog = local('dist/matching-catalog.json');
  const ids = new Set(catalog.map(row => row.id));
  check(ids.size === 427 && catalog.length === 427 && roles.every(r => ids.has(r.id)), 'Build the 427-card catalog first.');
  return catalog.map(row => {
    const known = roles.find(r => r.id === row.id);
    check(/^\d{4}$/u.test(row.id) && (!known || known.name === row.name), 'Unexpected catalog entry.');
    return known || {id: row.id, slug: row.slug, name: row.name, hint: row.hint, category: row.category};
  });
}

function inspect(input, catalog) {
  try {
    const card = matchCard(readReply(input, catalog), catalog);
    return {
      status: 'matched',
      mode: card.mode,
      id: card.role.id,
      name: card.role.name,
      link: makeShareUrl(base, card.mode, card.role.id),
    };
  } catch (error) {
    if (error.code === 'insufficient_evidence') return { status: error.code, id: null, link: null };
    throw new Error('Unrecognized or conflicting reply. Check the original receipt and the catalog.');
  }
}

function verifyCatalog() {
  const cards = allCards();
  let links = 0;
  let receipts = 0;
  let labels = 0;
  for (const role of cards) {
    const plain = [
      '主卡：' + role.id + ' ' + role.name + '。先列清单。',
      '主卡：' + role.name + '（' + role.id + '）。',
      '最像「' + role.name + '」（编号 ' + role.id + '）',
      JSON.stringify({role:role.name, role_id:role.id}),
      '主卡：' + role.slug,
    ];
    for (const line of plain) {
      check(inspect(line, cards).id === role.id, 'Check explicit role ' + role.id);
      labels++;
    }
    for (const mode of ['human','ai']) {
      const raw = JSON.stringify({...examples[mode], role_id:role.id});
      const got = inspect(raw, cards);
      check(got.mode === mode && got.id === role.id, 'Check V3 receipt ' + role.id);
      receipts++;
      const expected = base + '#card=v1.' + mode + '.' + role.id;
      const publicCard = readShare(new URL(got.link).hash, cards);
      check(got.link === expected && publicCard.role === role && !publicCard.report, 'Check old URL ' + role.id);
      const shared = makeShareText(base,matchCard(readReply(raw, cards),cards));
      check(shared.endsWith(expected) && !shared.includes(examples[mode].report.why), 'Check share boundary ' + role.id);
      links++;
    }
  }
  return {cards: cards.length, labels, receipts, links};
}

async function main() {
  check(!extra.length, 'Too many options.');
  if (task === 'example' && Object.hasOwn(examples, arg)) return examples[arg];
  if (task === 'demo' && Object.hasOwn(examples, arg)) return inspect(JSON.stringify(examples[arg]),roles);
  if (task === 'verify' && !arg) return verifyCatalog();
  if (task === 'check' && (!arg || arg === '--full')) {
    check(!process.stdin.isTTY, 'Send one JSON receipt to standard input.');
    let raw = '';
    process.stdin.setEncoding('utf8');
    for await (const chunk of process.stdin) {
      raw += chunk;
      check(raw.length <= 65536, 'Input too long.');
    }
    return inspect(raw, arg ? allCards() : roles);
  }
  throw new Error('Use example or demo with human, ai or short. Use check [--full] with stdin or verify after building dist.');
}
try {
  console.log(JSON.stringify(await main()));
} catch (error) {
  const message = error.code === 'ENOENT' ? 'Build dist first.' : error instanceof SyntaxError ? 'Check the local catalog.' : error.message;
  console.error(message);
  process.exitCode = 2;
}
