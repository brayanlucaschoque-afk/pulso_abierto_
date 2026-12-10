import { afterEach, expect, it, vi } from 'vitest';
import { fetchPrices } from '../services/prices';
afterEach(()=>vi.unstubAllGlobals());
it('transforma una respuesta HTTP exitosa',async()=>{
 vi.stubGlobal('fetch',vi.fn(async()=>new Response(JSON.stringify({bitcoin:{usd:42}}),{status:200})));
 expect(await fetchPrices()).toEqual([{id:'bitcoin',name:'Bitcoin',symbol:'BTC',glyph:'₿',price:42}]);
});
it('rechaza una respuesta HTTP no exitosa',async()=>{
 vi.stubGlobal('fetch',vi.fn(async()=>new Response('',{status:503})));
 await expect(fetchPrices()).rejects.toThrow('HTTP 503');
});
