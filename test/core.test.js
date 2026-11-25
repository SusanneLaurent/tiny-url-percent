import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encodePath, encodeQuery, encodeFragment } from '../src/index.js';

test('encodes unreserved characters as-is', () => {
  assert.equal(encodePath('abc-._~'), 'abc-._~');
});

test('percent-encodes spaces and unicode', () => {
  assert.equal(encodePath('a b'), 'a%20b');
  assert.equal(encodePath('café'), 'caf%C3%A9');
});

test('keeps path reserved characters', () => {
  assert.equal(encodePath('!$&\'()*+,;=:@/'), '!$&\'()*+,;=:@/');
});

test('encodes path-unsafe characters', () => {
  assert.equal(encodePath('?'), '%3F');
  assert.equal(encodePath('#'), '%23');
  assert.equal(encodePath('['), '%5B');
});

test('query keeps ? and / but encodes # and [', () => {
  assert.equal(encodeQuery('a?b/c'), 'a?b/c');
  assert.equal(encodeQuery('a#b'), 'a%23b');
  assert.equal(encodeQuery('a[b]'), 'a%5Bb%5D');
});

test('fragment keeps ? and / but encodes # and [', () => {
  assert.equal(encodeFragment('a?b/c'), 'a?b/c');
  assert.equal(encodeFragment('a#b'), 'a%23b');
  assert.equal(encodeFragment('a[b]'), 'a%5Bb%5D');
});

test('handles empty strings', () => {
  assert.equal(encodePath(''), '');
  assert.equal(encodeQuery(''), '');
  assert.equal(encodeFragment(''), '');
});

test('encodes surrogate pairs as UTF-8', () => {
  assert.equal(encodePath('😀'), '%F0%9F%98%80');
});

test('encodes percent sign itself', () => {
  assert.equal(encodePath('%'), '%25');
});
