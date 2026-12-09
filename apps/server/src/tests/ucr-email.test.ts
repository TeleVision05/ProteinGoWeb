import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ucrEmail } from '../ucr-email';

describe('ucrEmail', () => {
  it('accepts ucr.edu and student.ucr.edu addresses and lowercases them', () => {
    assert.equal(ucrEmail(' Student@UCR.edu '), 'student@ucr.edu');
    assert.equal(ucrEmail('Name@Student.UCR.edu'), 'name@student.ucr.edu');
  });

  it('rejects other domains, including lookalikes and other subdomains', () => {
    assert.equal(ucrEmail('student@gmail.com'), null);
    assert.equal(ucrEmail('student@notucr.edu'), null);
    assert.equal(ucrEmail('student@ucr.edu.evil.com'), null);
    assert.equal(ucrEmail('student@cs.ucr.edu'), null);
    assert.equal(ucrEmail('@ucr.edu'), null);
    assert.equal(ucrEmail(''), null);
  });
});
