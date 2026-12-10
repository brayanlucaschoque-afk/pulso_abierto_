import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { useFavorites } from '../store/favorites';
const prices = { bitcoin: {usd: 95000}, ethereum: {usd: 3200}, solana: {usd: 150} };
const success = () => new Response(JSON.stringify(prices), {status:200});
beforeEach(()=>{localStorage.clear();useFavorites.setState({favorites:[]});});
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
function open(){render(<MemoryRouter><App/></MemoryRouter>);return userEvent.setup();}
describe('Pulso Abierto',()=>{
 it('marca en listado y desmarca en detalle',async()=>{
  vi.stubGlobal('fetch',vi.fn(async()=>success())); const user=open();
  await user.click(screen.getByRole('button',{name:/Consultar precios/i}));
  const card=(await screen.findByText('Bitcoin',{selector:'.coin-name'})).closest('article')!;
  await user.click(within(card).getByRole('button',{name:'Marcar favorito'}));
  expect(within(card).getByRole('button',{name:'Quitar favorito'}).getAttribute('aria-pressed')).toBe('true');
  await user.click(within(card).getByRole('link',{name:'Ver detalle de Bitcoin'}));
  await user.click(screen.getByRole('button',{name:'Quitar favorito'}));
  expect(screen.getByRole('button',{name:'Marcar favorito'}).getAttribute('aria-pressed')).toBe('false');
 });
 it('muestra carga y resultado',async()=>{
  let resolve!: (response:Response)=>void;
  vi.stubGlobal('fetch',vi.fn(()=>new Promise<Response>(r=>{resolve=r;}))); const user=open();
  await user.click(screen.getByRole('button',{name:/Consultar precios/i}));
  expect(screen.getByRole('status').textContent).toContain('Cargando'); resolve(success());
  await screen.findByText('Bitcoin',{selector:'.coin-name'});
  expect(screen.getByRole('status').textContent).toContain('3 criptomonedas');
 });
 it('muestra error y permite recuperar la consulta',async()=>{
  vi.stubGlobal('fetch',vi.fn().mockResolvedValueOnce(new Response('',{status:503})).mockImplementation(async()=>success())); const user=open();
  await user.click(screen.getByRole('button',{name:/Consultar precios/i}));
  await user.click(await screen.findByRole('button',{name:'Volver a intentar'}));
  await screen.findByText('Bitcoin',{selector:'.coin-name'});
  expect(screen.getByRole('status').textContent).toContain('Consulta completada');
 });
 it('recupera favoritos desde almacenamiento',async()=>{
  useFavorites.getState().toggle('bitcoin');
  expect(JSON.parse(localStorage.getItem('pulso-abierto-favoritos')!).state).toEqual({favorites:['bitcoin']});
  useFavorites.setState({favorites:[]});
  localStorage.setItem('pulso-abierto-favoritos',JSON.stringify({state:{favorites:['bitcoin']},version:0}));
  await useFavorites.persist.rehydrate(); expect(useFavorites.getState().favorites).toEqual(['bitcoin']);
  useFavorites.getState().toggle('bitcoin'); expect(JSON.parse(localStorage.getItem('pulso-abierto-favoritos')!).state.favorites).toEqual([]);
 });
});
