import test from 'node:test';
import assert from 'node:assert/strict';
import { getSeedPortfolioData } from '../js/db-seed.js';
import { mergeQaContent } from '../js/qa-content-update.js';

test('QA update preserves contact edits and adds Learning Studio only once', () => {
  const current = getSeedPortfolioData();
  current.contact.socials = [{name:'Zalo', isZalo:true, id:'existing'}];
  current.header.title = 'Senior Quality Assurance Engineer';
  current.experience.jobs[0].role = 'Quality Assurance Engineer';
  const updated = mergeQaContent(current);
  assert.equal(updated.header.title, 'Quality Assurance Lead');
  assert.equal(updated.experience.jobs[0].role, updated.header.title);
  assert.match(updated.header.tagline, /more than 10 QA engineers/);
  assert.equal(updated.contact.socials[0].url, 'https://fullstack-qa-studio-2611.web.app/');
  assert.deepEqual(updated.contact.socials.slice(1), current.contact.socials);
  assert.deepEqual(mergeQaContent(updated), updated);
  updated.contact.socials[0].url = 'https://fullstack-qa-studio-2611.web.app';
  updated.contact.socials[0].name = 'QA Studio';
  updated.contact.socials[0].id = 'studio';
  const refreshed = mergeQaContent(updated);
  assert.equal(refreshed.contact.socials.length, 2);
  assert.equal(refreshed.contact.socials[0].id, 'studio');
});
