import { coins, type Coin } from '../types';
const API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';
export async function fetchPrices(signal?: AbortSignal, demo?: string | null): Promise<Coin[]> {
  let data: unknown;
  if (demo === 'result' || demo === 'empty' || demo === 'error') await new Promise(resolve => setTimeout(resolve, 1000));
  if (signal?.aborted) throw new Error('Consulta cancelada');
  if (demo === 'error') throw new Error('Error simulado');
  if (demo === 'empty') data = {};
  else if (demo === 'result') data = {bitcoin:{usd:95000},ethereum:{usd:3200},solana:{usd:150}};
  else {
    const response = await fetch(API_URL, {signal, headers:{Accept:'application/json'}, cache:'no-store'});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    data = await response.json();
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Respuesta inválida');
  const entries = data as Record<string, unknown>;
  return coins.flatMap(coin => {
    const entry = entries[coin.id];
    if (entry === undefined) return [];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) throw new Error('Precio inválido');
    const price = (entry as {usd?:unknown}).usd;
    if (price === undefined) return [];
    if (typeof price !== 'number' || !Number.isFinite(price)) throw new Error('Precio inválido');
    return [{...coin, price}];
  });
}
