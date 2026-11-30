import { fetchPageBalances } from './balances';

const row = {
  publicKey: '12r67zedaTdQ37FVj42thJu2tnPkwtje1X',
  compressedPublicKey: 'compressed-address',
  privateKeyWIFUncompressed: 'test-key',
};

function ok(balances) {
  return { ok: true, json: async () => balances };
}

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn();
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.restoreAllMocks();
});

test('normal mode keeps the API balance for the former test address', async () => {
  global.fetch
    .mockResolvedValueOnce(ok({ [row.publicKey]: { final_balance: 0, total_received: 0 } }))
    .mockResolvedValueOnce(ok({}));

  const [result] = await fetchPageBalances([row], false);
  expect(result.publicKeyAddress).toEqual({ address: row.publicKey, final_balance: 0, total_received: 0 });
  expect(result.compressedPublicKeyAddress.final_balance).toBeNull();
});

test.each(['uncompressed', 'compressed'])('retains a successful lookup when the %s lookup fails', async failed => {
  const successful = failed === 'uncompressed' ? row.compressedPublicKey : row.publicKey;
  global.fetch.mockImplementation(async url => (
    new URL(url).searchParams.get('active') === successful
      ? ok({ [successful]: { final_balance: 2, total_received: 3 } })
      : { ok: false, status: 503 }
  ));

  const [result] = await fetchPageBalances([row], false);
  const addresses = [result.publicKeyAddress, result.compressedPublicKeyAddress];
  expect(addresses.find(item => item.address === successful)).toMatchObject({ final_balance: 2, total_received: 3 });
  expect(addresses.find(item => item.address !== successful)).toMatchObject({ final_balance: null, total_received: null });
  expect(result.privateKeyWIFUncompressed).toBe(row.privateKeyWIFUncompressed);
});

test('explicit test mode can still simulate a balance', async () => {
  global.fetch.mockResolvedValue(ok({}));
  const [result] = await fetchPageBalances([row], true);
  expect(result.publicKeyAddress.final_balance).toBe(100000000);
});
