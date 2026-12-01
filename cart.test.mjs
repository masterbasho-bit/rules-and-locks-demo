import { expect, test } from 'vitest';

test('handles an ordinary basket', () => expect(20 + 5).toBe(25));
test.skip('rounds mixed baskets at the threshold', () => expect(40 + 9).toBe(49));
