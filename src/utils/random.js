// Draw a uniform offset without rounding the bounds to a floating-point number.
export function randomBigIntBetween(min, max) {
  const span = max - min + 1n;
  if (span === 1n) return min;

  const bits = (span - 1n).toString(2).length;
  const bytes = new Uint8Array(Math.ceil(bits / 8));
  const mask = (1n << BigInt(bits)) - 1n;

  let offset;
  do {
    crypto.getRandomValues(bytes);
    offset = 0n;
    for (const byte of bytes) {
      offset = (offset << 8n) | BigInt(byte);
    }
    offset &= mask;
  } while (offset >= span);

  return min + offset;
}
