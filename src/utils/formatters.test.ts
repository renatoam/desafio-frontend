import { describe, it, expect } from 'vitest';
import { formatNumber, formatDuration, formatRelativeTime, truncateText } from './formatters';

describe('formatNumber', () => {
  it('formats numbers under 1000', () => {
    expect(formatNumber(999)).toBe('999');
    expect(formatNumber('500')).toBe('500');
  });

  it('formats thousands', () => {
    expect(formatNumber(1000)).toBe('1K');
    expect(formatNumber(1500)).toBe('1.5K');
    expect(formatNumber(999999)).toBe('1000K');
  });

  it('formats millions', () => {
    expect(formatNumber(1000000)).toBe('1M');
    expect(formatNumber(2500000)).toBe('2.5M');
  });

  it('formats billions', () => {
    expect(formatNumber(1000000000)).toBe('1B');
    expect(formatNumber(3500000000)).toBe('3.5B');
  });

  it('handles invalid numbers', () => {
    expect(formatNumber('invalid')).toBe('0');
  });
});

describe('formatDuration', () => {
  it('formats seconds only', () => {
    expect(formatDuration('PT45S')).toBe('0:45');
  });

  it('formats minutes and seconds', () => {
    expect(formatDuration('PT4M13S')).toBe('4:13');
  });

  it('formats hours, minutes and seconds', () => {
    expect(formatDuration('PT1H23M45S')).toBe('1:23:45');
  });

  it('pads single digits', () => {
    expect(formatDuration('PT2M5S')).toBe('2:05');
  });

  it('handles invalid duration', () => {
    expect(formatDuration('invalid')).toBe('0:00');
  });
});

describe('formatRelativeTime', () => {
  it('formats recent time', () => {
    const now = new Date();
    expect(formatRelativeTime(now.toISOString())).toBe('just now');
  });

  it('formats hours ago', () => {
    const hoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
    expect(formatRelativeTime(hoursAgo.toISOString())).toBe('2 hours ago');
  });

  it('formats days ago', () => {
    const daysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    expect(formatRelativeTime(daysAgo.toISOString())).toBe('3 days ago');
  });
});

describe('truncateText', () => {
  it('truncates long text', () => {
    expect(truncateText('This is a long text', 10)).toBe('This is a ...');
  });

  it('does not truncate short text', () => {
    expect(truncateText('Short', 10)).toBe('Short');
  });
});
