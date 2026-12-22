import test from 'node:test';
import assert from 'node:assert/strict';
import {cvFilename} from '../js/cv/filename.js';

const fields = [{key:'name',text:'Phat Tran'}, {key:'role',text:'Quality Assurance Lead'}];
test('public CV filename uses the saved name and role', () => {
  assert.equal(cvFilename(fields), 'CV_Phat_Tran_Quality_Assurance_Lead.pdf');
  assert.equal(cvFilename(fields, 'Quality Assurance Lead - API Automation'), 'CV_Phat_Tran_Quality_Assurance_Lead_API_Automation.pdf');
});
test('CV filenames preserve accents and remove unsafe separators', () => {
  assert.equal(cvFilename([{key:'name',text:'  Trần   Tấn Phát / '}], 'QA: Lead'), 'CV_Trần_Tấn_Phát_QA_Lead.pdf');
  assert.equal(cvFilename(fields.slice(0,1)), 'CV_Phat_Tran.pdf');
  assert.equal(cvFilename(), 'CV.pdf');
});
