import { useState, type FormEvent } from 'react';
import { z } from 'zod';
const schema = z.object({ search: z.string().trim().refine(v => v.length === 0 || v.length >= 2, 'Escribe al menos dos caracteres o deja el campo vacío.'), selection: z.enum(['all','bitcoin','ethereum','solana'], {errorMap:()=>({message:'Selecciona una opción válida.'})}) });
export type Criteria = z.infer<typeof schema>;
export default function QueryForm({onQuery, loading}: {onQuery:(criteria:Criteria)=>void; loading:boolean}) {
  const [search,setSearch] = useState('');
  const [selection,setSelection] = useState('all');
  const [errors,setErrors] = useState<{search?:string[];selection?:string[]}>({});
  function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = schema.safeParse({search,selection});
    if (!result.success) {setErrors(result.error.flatten().fieldErrors); return;}
    setErrors({}); onQuery(result.data);
  }
  return <form className="controls" onSubmit={submit} noValidate>
    <div><span className="control-label">Consulta de precios</span><p className="hint">Actualiza las cotizaciones cuando quieras.</p></div><label htmlFor="search">Buscar por nombre o símbolo</label><input id="search" value={search} onChange={e=>setSearch(e.target.value)} aria-invalid={!!errors.search} aria-describedby="search-help search-error" disabled={loading}/>
    <p id="search-help" className="hint">Deja vacío para mostrar todas.</p><p id="search-error" role="alert">{errors.search?.[0]}</p>
    <label htmlFor="selection">Criptomoneda</label><select id="selection" value={selection} onChange={e=>setSelection(e.target.value)} aria-invalid={!!errors.selection} aria-describedby="selection-error" disabled={loading}><option value="all">Todas</option><option value="bitcoin">Bitcoin</option><option value="ethereum">Ethereum</option><option value="solana">Solana</option></select><p id="selection-error" role="alert">{errors.selection?.[0]}</p>
    <button id="consulta-btn" type="submit" disabled={loading}>{loading?'Consultando precios…':'↻ Consultar precios'}</button>
  </form>;
}
