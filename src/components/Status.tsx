import type { ViewState } from '../types';
export default function Status({state,count=0,onRetry,showRetry=true}: {state:ViewState;count?:number;onRetry:()=>void;showRetry?:boolean}) {
  const messages = {initial:'Listo para consultar. Presiona «Consultar precios» para comenzar.',loading:'Cargando precios. Espera un momento…',result:`Consulta completada. Se muestran ${count} criptomonedas en USD.`,empty:'La consulta se completó, pero no se encontraron precios disponibles.',error:'No se pudieron obtener los precios. Revisa tu conexión o inténtalo nuevamente.'};
  return <><div className={`status status-${state==='result'?'success':state}`} role="status" aria-live="polite" aria-atomic="true">{messages[state]}</div>{state==='error' && showRetry && <button type="button" onClick={onRetry}>Volver a intentar</button>}</>;
}
