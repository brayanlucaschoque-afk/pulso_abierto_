import {useEffect,useState} from 'react';
import {Link,useParams,useLocation} from 'react-router-dom';
import {coins,formatPrice,type Coin,type ViewState} from '../types';
import {fetchPrices} from '../services/prices';
import Status from '../components/Status';
import FavoriteButton from '../components/FavoriteButton';
export default function Detail(){
 const {id}=useParams(); const {search}=useLocation(); const demo=new URLSearchParams(search).get('demo');
 const valid=coins.find(coin=>coin.id===id);
 const [data,setData]=useState<Coin|null>(null); const [state,setState]=useState<ViewState>('loading'); const [attempt,setAttempt]=useState(0);
 useEffect(()=>{if(!valid)return;const controller=new AbortController();setState('loading');setData(null);fetchPrices(controller.signal,demo).then(items=>{if(controller.signal.aborted)return;const found=items.find(item=>item.id===id);setData(found??null);setState(found?'result':'empty');}).catch(()=>{if(!controller.signal.aborted)setState('error');});return()=>controller.abort();},[id,valid,demo,attempt]);
 return <section className="dashboard detail"><Link to={`/${search}`}>Volver a la consulta</Link>{!valid?<><h1>Criptomoneda inexistente</h1><p>El identificador no corresponde a Bitcoin, Ethereum o Solana.</p></>:<><h1>{valid.name} ({valid.symbol})</h1><FavoriteButton id={valid.id}/>{['result','empty','error'].includes(demo??'')&&<p>Datos de demostración, no reales.</p>}<Status state={state} count={data?1:0} onRetry={()=>setAttempt(n=>n+1)}/>{state==='result'&&data&&data.id===id&&<><p>Precio actual en USD</p><p className="price">{formatPrice(data.price)}</p><p>Fuente: CoinGecko.</p></>}</>}</section>;
}
