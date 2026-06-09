import { it, expect } from 'vitest';
import { add, subtract, multiply } from './math.js';

it('add', () => {
    expect(add(2, 3)).toBe(5);
});

it('subtract', () => {
    expect(subtract(5, 2)).toBe(3);
});

it('multiply', () => {
    expect(multiply(3, 4)).toBe(12);
});
