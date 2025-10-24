import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { storage } from './localStorage';

describe('localStorage utility', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('get', () => {
    it('retrieves and parses stored items', () => {
      localStorage.setItem('test', JSON.stringify({ foo: 'bar' }));
      expect(storage.get('test')).toEqual({ foo: 'bar' });
    });

    it('returns default value for non-existent keys', () => {
      expect(storage.get('nonexistent', { default: 'value' })).toEqual({ default: 'value' });
    });

    it('returns null when no default provided', () => {
      expect(storage.get('nonexistent')).toBeNull();
    });

    it('handles JSON parse errors', () => {
      localStorage.setItem('invalid', 'not-json');
      expect(storage.get('invalid')).toBeNull();
    });
  });

  describe('set', () => {
    it('stores items as JSON', () => {
      const testData = { foo: 'bar', num: 123 };
      expect(storage.set('test', testData)).toBe(true);
      expect(JSON.parse(localStorage.getItem('test') || '')).toEqual(testData);
    });

    it('handles storage errors gracefully', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Storage full');
      });
      expect(storage.set('test', 'value')).toBe(false);
    });
  });

  describe('remove', () => {
    it('removes items from storage', () => {
      localStorage.setItem('test', 'value');
      expect(storage.remove('test')).toBe(true);
      expect(localStorage.getItem('test')).toBeNull();
    });
  });

  describe('clear', () => {
    it('clears all storage', () => {
      localStorage.setItem('key1', 'value1');
      localStorage.setItem('key2', 'value2');
      expect(storage.clear()).toBe(true);
      expect(localStorage.length).toBe(0);
    });
  });
});
