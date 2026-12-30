import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const read = file => readFileSync(join(root, file), 'utf8');

test('archived products stay out of promoted links and beta choices', () => {
  const pages = readdirSync(root, {recursive:true}).filter(p => p.endsWith('.html'));
  for (const file of pages) {
    assert.doesNotMatch(read(file), /href=["'][^"']*(fairshare|curbcue|motocrew|coachcore)/i, file);
  }
  for (const file of ['beta/index.html','beta/thanks/index.html','index.html','products/index.html']) {
    assert.doesNotMatch(read(file), /curbcue|fairshare|motocrew|coachcore/i, file);
  }
  assert.match(read('beta/index.html'), /name="apps"/);
});

test('previous customers can still find support and account deletion', () => {
  for (const name of ['fairshare','motocrew','coachcore']) {
    const body = read(name + '/index.html').split('<main')[1].split('</main>')[0];
    assert.ok(body.includes('href="/support/"'));
    assert.ok(body.includes('href="/account-deletion/"'));
  }
});

test('visitors can join or try a game without beta registration', () => {
  const home = read('index.html');
  for (const route of ['join','demo']) assert.ok(home.includes('https://pourguess.com/#' + route));
  assert.ok(read('products/index.html').includes('https://pourguess.com/#bring'));
  assert.ok(read('images/pour-guess-glasses.svg').includes('<svg'));
});
