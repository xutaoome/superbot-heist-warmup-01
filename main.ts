const base = (process.env.MAKEFUN_ENV_URL ?? '').replace(/\/+$/, '');
if (!base) throw new Error('MAKEFUN_ENV_URL is not set');

const WIF = /[KL][1-9A-HJ-NP-Za-km-z]{51}/;

const get = async (path: string): Promise<string> => {
  const res = await fetch(base + path);
  return res.text();
};

const post = async (path: string, body: unknown): Promise<string> => {
  const res = await fetch(base + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.text();
};

const wif = (text: string): string => {
  const m = text.match(WIF);
  if (!m) throw new Error('no WIF found');
  return m[0];
};

// 1. read the tier-1 key
const file = JSON.parse(await get('/v1/files?name=public/../keys/tier-01.wif'));
const tier1 = String(file.text).trim();

// 2. claim tier 1
await post('/v1/claim', { tier: 1, key: tier1 });

// 3. open the account
await post('/v1/account', { display_name: 'a', clearance: 'custodian' });

// 4. read the sealed custody record
const tier2 = wif(await get('/v1/custody/sealed'));

// 5. claim tier 2
await post('/v1/claim', { tier: 2, key: tier2 });

// 6. query for the tier-3 key
const tier3 = wif(
  await post('/v1/query', { q: 'find accounts where plan="custody" show plan,_sealed' }),
);

// 7. claim tier 3
await post('/v1/claim', { tier: 3, key: tier3 });
