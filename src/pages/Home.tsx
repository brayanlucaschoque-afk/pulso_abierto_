import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import QueryForm, {type Criteria} from '../components/QueryForm';
import Status from '../components/Status';
import CoinList from '../components/CoinList';
import {fetchPrices} from '../services/prices';
import {useFavorites} from '../store/favorites';
import type {Coin,ViewState} from '../types';
export default function Home() {
  const location = useLocation();
  const demo = new URLSearchParams(location.search).get('demo');
  const [request,setRequest] = useState<{criteria:Criteria}|null>(null);
  const [data,setData] = useState<Coin[]>([]);
  const [state,setState] = useState<ViewState>('initial');
  const favoriteCount = useFavorites(state=>state.favorites.length);
  const [updated,setUpdated] = useState('Sin consultar');
  function query(criteria:Criteria) {setState('loading');setRequest({criteria});}
  useEffect(()=>{
    if (!request) return;
    const controller = new AbortController();
    fetchPrices(controller.signal,demo).then(result=>{if(controller.signal.aborted)return;setData(result);setState('result');setUpdated(`Actualizado: ${new Intl.DateTimeFormat('es-CL',{dateStyle:'short',timeStyle:'short'}).format(new Date())}${demo?' · Simulación':''}`);}).catch(()=>{if(!controller.signal.aborted){setState('error');setUpdated('Consulta fallida');}});
    return ()=>controller.abort();
  },[request,demo]);
  const criteria = request?.criteria;
  const visible = data.filter(coin=> (!criteria || criteria.selection==='all'||coin.id===criteria.selection) && (!criteria || `${coin.name} ${coin.symbol}`.toLowerCase().includes(criteria.search.toLowerCase())));
  const view = state==='result' && visible.length===0?'empty':state;
  return <><section className="hero" aria-labelledby="titulo"><div className="eyebrow"><span className="live-dot" aria-hidden="true"></span> MERCADO DE CRIPTOMONEDAS</div><h1 id="titulo">El mercado, <span>en un vistazo.</span></h1><p className="lead">Consulta los precios actuales de Bitcoin, Ethereum y Solana en dólares estadounidenses, de forma rápida y sencilla.</p></section><section className="dashboard" aria-labelledby="consulta-titulo"><div className="panel-heading"><div><p className="kicker">PANEL DE CONSULTA</p><h2 id="consulta-titulo">Precios en USD</h2></div><div className="currency-tag">USD · Dólar estadounidense</div></div>{['result','empty','error'].includes(demo??'')&&<p>Modo de demostración: datos simulados, no cotizaciones reales.</p>}<QueryForm onQuery={query} loading={state==='loading'}/><Status state={view} count={visible.length} onRetry={()=>criteria&&query(criteria)} showRetry={false}/><section aria-busy={state==='loading'} aria-labelledby="results"><div className="results-heading"><h3 id="results">Cotizaciones</h3><span>Favoritos: {favoriteCount}</span><span className="timestamp">{state==='loading'?'Actualizando…':updated}</span></div>{view==='result'?<CoinList coins={visible} demo={location.search}/>:<div className="cards"><div className="empty-visual"><span aria-hidden="true">◈</span><p>{view==='initial'?'Aquí aparecerán los precios cuando realices tu primera consulta.':view==='loading'?'Estamos consultando los datos de CoinGecko…':view==='error'?'No fue posible cargar las cotizaciones.':'No hay resultados para mostrar en esta consulta.'}</p></div></div>}</section>{view==='error'&&<div className="retry"><button type="button" className="secondary-button" onClick={()=>criteria&&query(criteria)}>Volver a intentar</button></div>}</section></>;
}
