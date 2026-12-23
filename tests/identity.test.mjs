import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {matchCard, readReply, makePrompt, makeShareText, readShare} from '../public/core.mjs';

const roles = [
  ...JSON.parse(readFileSync(new URL('../public/roles.json', import.meta.url))),
  {id:'0414', name:'上一位理发师', slug:'0414-previous-barber'},
  {id:'2098', name:'县城木匠爷爷', slug:'2098-carpenter-grandpa'},
  {id:'0005', name:'县城陆国富', slug:'0005-lu-guofu'},
  {id:'2978', name:'县城陆国富', slug:'2978-lu-guofu-alt'},
];
const id = text => matchCard(readReply(text, roles), roles).role.id;

test('a four-digit primary card label survives a name and an unrelated trait', () => {
  assert.equal(id('**主卡**：0414 上一位理发师。先列清单。'), '0414');
  assert.equal(id('AI 的主卡是 2098 · 县城木匠爷爷，先核对细节。'), '2098');
  assert.equal(id('主卡：县城木匠爷爷（2098）'), '2098');
  assert.equal(id('主卡是 ０４１４ · 上一位理发师。'), '0414');
});

test('a number disambiguates equal display names without guessing', () => {
  assert.equal(id('主卡：2978 县城陆国富'), '2978');
  assert.equal(id('我最像「县城陆国富」（编号 0005）'), '0005');
  assert.throws(() => id('主卡：县城陆国富。先列清单。'), /四位编号/u);
  assert.throws(() => id('最像「县城陆国富」（编号 0206）。'), /编号/u);
});

test('a mismatched, missing or conflicting explicit ID cannot fall through to a trait', () => {
  for (const text of [
    '主卡：0414 县城木匠爷爷。先列清单。', '主卡：9999。先做小样。',
    '主卡：0414。主卡：2098。先做个小样。', '主卡：0206。主卡：0414。',
  ]) assert.throws(() => id(text));
  assert.throws(() => id('并非主卡 0414 上一位理发师。'));
  assert.equal(id('2026 年先列清单，再核对细节。'), '0190');
  assert.equal(id('你不像县城公文包，但最像「县城木匠爷爷」（编号 2098）。'), '2098');
});

test('explicit JSON ID and gallery name agree even with a namesake', () => {
  assert.equal(id('{"role":"县城陆国富","role_id":"2978"}'), '2978');
  assert.throws(() => id('{"role":"县城陆国富","role_id":"0206"}'));
  assert.throws(() => id('{"role_id":"9999","traits":["observe"]}'));
});

test('current conversation prompts and previously authorized material stay separate', () => {
  const returnUrl='https://example.org/try/#import';
  for (const mode of ['human','ai']) {
    const current = makePrompt({mode, returnUrl, scope:'current'},roles);
    assert.match(current, /只使用本次对话/u);
    assert.doesNotMatch(current, /最多参考 20|近 30 天|再参考/u);
    assert.match(current, /scope 固定为 "current"/u);
    const extended = makePrompt({mode,returnUrl,scope:'history'},roles);
    assert.match(extended,/最多参考 20/u);
    assert.notEqual(extended,current);
  }
  assert.throws(() => makePrompt({mode:'human',returnUrl,scope:'unselected'},roles));
});

test('old share fragments open only the role and never contain a private report', () => {
  for (const role of roles) for (const mode of ['human','ai']) {
    const card = readShare(`#card=v1.${mode}.${role.id}`,roles);
    const text = makeShareText('https://example.org/try/', {...card,report:{why:'Private fixture'}});
    assert.equal(text.split('\n').at(-1), `https://example.org/try/#card=v1.${mode}.${role.id}`);
    assert.ok(!text.includes('Private fixture'));
  }
});
