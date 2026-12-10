import { Link } from 'react-router-dom';
import { formatPrice, type Coin } from '../types';
import FavoriteButton from './FavoriteButton';
export default function CoinCard({coin,demo}: {coin:Coin;demo:string}) {
  return <article className="coin-card"><div className="coin-top"><span className="coin-icon" aria-hidden="true">{coin.glyph}</span><div><div className="coin-name">{coin.name}</div><div className="coin-symbol">{coin.symbol}</div></div></div><p className="price-label">PRECIO ACTUAL</p><div className="price">{formatPrice(coin.price)}</div><p><Link to={`/criptomonedas/${coin.id}${demo}`}>Ver detalle de {coin.name}</Link></p><FavoriteButton id={coin.id}/></article>;
}
