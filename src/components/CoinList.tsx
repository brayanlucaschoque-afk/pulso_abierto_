import CoinCard from './CoinCard';
import type {Coin} from '../types';
export default function CoinList({coins,demo}: {coins:Coin[];demo:string}) {
  return <div className="cards">{coins.map(coin=><CoinCard key={coin.id} coin={coin} demo={demo}/>)}</div>;
}
