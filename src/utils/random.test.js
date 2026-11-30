import { randomBigIntBetween } from './random';

const originalCrypto = Object.getOwnPropertyDescriptor(global, 'crypto');
let random;

beforeEach(() => {
  random = jest.fn();
  Object.defineProperty(global, 'crypto', {
    configurable: true,
    value: { getRandomValues: random },
  });
});

afterEach(() => {
  if (originalCrypto) {
    Object.defineProperty(global, 'crypto', originalCrypto);
  } else {
    delete global.crypto;
  }
});

test('includes both endpoints of a range above Number.MAX_SAFE_INTEGER', () => {
  random.mockImplementationOnce(bytes => bytes.fill(0))
    .mockImplementationOnce(bytes => bytes.fill(1));

  const min = 1n << 248n;
  expect(randomBigIntBetween(min, min + 1n)).toBe(min);
  expect(randomBigIntBetween(min, min + 1n)).toBe(min + 1n);
});

test('rejects out-of-range offsets instead of biasing the distribution', () => {
  random.mockImplementationOnce(bytes => bytes.fill(3))
    .mockImplementationOnce(bytes => bytes.fill(2));

  expect(randomBigIntBetween(10n, 12n)).toBe(12n);
  expect(random).toHaveBeenCalledTimes(2);
});
