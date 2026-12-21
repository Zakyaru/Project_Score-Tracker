import { describe, it, expect } from 'vitest';
import { hashPassword, verifyPassword } from './password.js';

describe('hashPassword', () => {
  it('does not return the password itself', async () => {
    const passwordHash = await hashPassword('my-password');

    expect(passwordHash).not.toBe('my-password');
  });

  it('returns a different hash each time (random salt)', async () => {
    const passwordHash1 = await hashPassword('my-password');
    const passwordHash2 = await hashPassword('my-password');

    expect(passwordHash1).not.toBe(passwordHash2);
  });
});

describe('verifyPassword', () => {
  it('returns false for a wrong password', async () => {
    const passwordHash = await hashPassword('my-password');

    expect(await verifyPassword(passwordHash, 'wrong-password')).toBe(false);
  });

  it('returns true for the right password', async () => {
    const passwordHash = await hashPassword('my-password');

    expect(await verifyPassword(passwordHash, 'my-password')).toBe(true);
  });
});
