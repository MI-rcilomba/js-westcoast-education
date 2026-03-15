import { describe, it, expect } from 'vitest';
import { getQueryParam } from './getQueryParam';

describe('getQueryParam', () => {
  it('should return id from url', () => {
    window.history.pushState({}, '', '?id=5');

    const result = getQueryParam('id');

    expect(result).toBe('5');
  });

  it('should return null if param does not exist', () => {
    window.history.pushState({}, '', '?name=test');

    const result = getQueryParam('id');

    expect(result).toBe(null);
  });
});
