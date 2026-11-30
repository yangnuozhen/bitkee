export async function fetchAddressBalances(addresses) {
  if (addresses.length === 0) return {};

  try {
    const query = new URLSearchParams({ cors: 'true', active: addresses.join(',') });
    const response = await fetch(`https://blockchain.info/balance?${query}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    return (await response.json()) ?? {};
  } catch (error) {
    console.error('Could not load address balances:', error);
    return {};
  }
}

export function readAddressBalance(address, balances) {
  const { final_balance, total_received } = balances[address] ?? {};
  return {
    address,
    final_balance: Number.isSafeInteger(final_balance) && final_balance >= 0 ? final_balance : null,
    total_received: Number.isSafeInteger(total_received) && total_received >= 0 ? total_received : null,
  };
}

export async function fetchPageBalances(newData, isTestMode) {
  const [publicBalances, compressedBalances] = await Promise.all([
    fetchAddressBalances(newData.map(item => item.publicKey)),
    fetchAddressBalances(newData.map(item => item.compressedPublicKey))
  ]);
  const getBalance = (address, balances) => {
    if (isTestMode && (
      address === '1EoXPE6MzT4EnHvk2Ldj64M2ks2EAcZyH4' ||
      address === '12r67zedaTdQ37FVj42thJu2tnPkwtje1X'
    )) {
      return { address, final_balance: 100000000, total_received: 100000000 };
    }
    return readAddressBalance(address, balances);
  };

  return newData.map((item, index) => ({
    publicKeyAddress: getBalance(item.publicKey, publicBalances),
    compressedPublicKeyAddress: getBalance(item.compressedPublicKey, compressedBalances),
    privateKeyWIFUncompressed: item.privateKeyWIFUncompressed,
    originalIndex: index
  }));
}
