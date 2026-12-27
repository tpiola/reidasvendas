import { describe, expect, it } from 'vitest';
import {
  formatPhoneBR,
  isValidEmail,
  isValidPhoneBR,
  phoneDigitsBR,
} from '../lib/phone-br';

describe('phone-br helpers (lead capture, Frente B 2026-12-27)', () => {
  it('formats the progressive BR mask', () => {
    expect(formatPhoneBR('')).toBe('');
    expect(formatPhoneBR('16')).toBe('(16');
    expect(formatPhoneBR('1699233')).toBe('(16) 99233');
    expect(formatPhoneBR('16992333344')).toBe('(16) 99233-3344');
    expect(formatPhoneBR('1632324455')).toBe('(16) 3232-4455');
    expect(formatPhoneBR('+55 16 99233-3344')).toBe('(16) 99233-3344');
  });
  it('strips country code and caps at 11 digits', () => {
    expect(phoneDigitsBR('5516992333344999')).toBe('16992333344');
  });
  it('validates DDD + mobile/landline shapes', () => {
    expect(isValidPhoneBR('(16) 99233-3344')).toBe(true);
    expect(isValidPhoneBR('(16) 3232-4455')).toBe(true);
    expect(isValidPhoneBR('16999990000')).toBe(true);
    expect(isValidPhoneBR('123')).toBe(false);
    expect(isValidPhoneBR('(16) 19233-3344')).toBe(false);
    expect(isValidPhoneBR('(00) 99233-3344')).toBe(false);
  });
  it('validates e-mail shape', () => {
    expect(isValidEmail('dono@loja.com.br')).toBe(true);
    expect(isValidEmail('sem-arroba')).toBe(false);
    expect(isValidEmail('a@b')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });
});
