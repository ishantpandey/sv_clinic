import test from 'node:test';
import assert from 'node:assert/strict';
import { clinicDateTime, validateEnquiry, messageFor } from '../src/appointment.js';

const now = new Date('2026-03-01T18:45:00Z');
const data = { name:'Example Patient', phone:'+91 12345 67890', email:'', treatment:'Exercise Therapy', date:'2026-03-02', time:'10:00', message:'' };

test('rejects expired preferences using the clinic day at the UTC date boundary', () => {
  assert.equal(clinicDateTime(now), '2026-03-02T00:15');
  assert.match(validateEnquiry({...data,time:'00:10'}, now), /future/);
  assert.equal(validateEnquiry(data, now), '');
});
test('rejects whitespace-only names and ambiguous or short numbers', () => {
  assert.match(validateEnquiry({...data,name:'   '}, now), /name/);
  for (const phone of ['12345', '1234567890abc']) assert.match(validateEnquiry({...data,phone}, now), /phone/);
});
test('message presents the selected visit as a preference without blank optional fields', () => {
  const draft = messageFor(data);
  assert.match(draft, /Exercise Therapy/);
  assert.match(draft, /Preferred visit: 2026-03-02, 10:00 \(IST\)/);
  assert.doesNotMatch(draft, /Email:|confirmed/i);
});
