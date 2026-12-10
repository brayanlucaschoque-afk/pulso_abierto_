export const coins = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', glyph: '₿' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', glyph: 'Ξ' },
  { id: 'solana', name: 'Solana', symbol: 'SOL', glyph: '◎' },
] as const;
export type CoinId = typeof coins[number]['id'];
export type Coin = typeof coins[number] & { price: number };
export type ViewState = 'initial' | 'loading' | 'result' | 'empty' | 'error';
export const formatPrice = (price: number) => new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'}).format(price);
