// Vitest en el navegador: expect() y vi.fn() son los de Vitest; mount(), el de Vue Test Utils.
// describe(), it() y beforeEach() son un ejecutor propio, porque el de Vitest necesita Node.
import * as chai from "chai";
import { ASYMMETRIC_MATCHERS_OBJECT, GLOBAL_EXPECT, JestAsymmetricMatchers, JestChaiExpect, JestExtend, customMatchers, getState, setState } from "@vitest/expect";
import { clearAllMocks, fn, isMockFunction, resetAllMocks, restoreAllMocks, spyOn } from "@vitest/spy";
import { config, enableAutoUnmount, flushPromises, mount, shallowMount } from "@vue/test-utils";

chai.use(JestExtend);
chai.use(JestChaiExpect);
chai.use(JestAsymmetricMatchers);
const expect = (valor, mensaje) => chai.expect(valor, mensaje);
Object.assign(expect, chai.expect);
Object.assign(expect, globalThis[ASYMMETRIC_MATCHERS_OBJECT]);
globalThis[GLOBAL_EXPECT] = expect;
setState({ assertionCalls: 0, isExpectingAssertions: false, isExpectingAssertionsError: null, expectedAssertionsNumber: null, expectedAssertionsNumberErrorGen: null }, expect);
expect.getState = () => getState(expect);
expect.extend = (comparadores) => chai.expect.extend(expect, comparadores);
expect.extend(customMatchers);

const DateReal = Date;
const formato = (t, v) => { let i = 0; return t.replace(/%[sdifjo%]/g, (m) => m === "%%" ? "%" : i < v.length ? (typeof v[i] === "object" ? JSON.stringify(v[i++]) : String(v[i++])) : m).replace(/\$(\w+)/g, (m, k) => v[0] && typeof v[0] === "object" && k in v[0] ? String(v[0][k]) : m); };

/** reloj: { avanzar(ms): Promise, avanzarYa(ms) }, el reloj virtual del laboratorio. modulos: { "services/catalogo": { nombre: (f) => … } } */
export function nuevo(reloj, modulos) {
  const raiz = { nombre: "", hijos: [], antes: [], despues: [], antesDeTodo: [], despuesDeTodo: [], padre: null };
  let actual = raiz, ahora = null;
  const estado = { falsos: false, avisos: [] };
  const describe = (nombre, f) => { const g = { nombre: String(nombre), hijos: [], antes: [], despues: [], antesDeTodo: [], despuesDeTodo: [], padre: actual }; actual.hijos.push(g); actual = g; try { f(); } finally { actual = g.padre; } };
  const it = (nombre, f) => { actual.hijos.push({ nombre: String(nombre), f }); };
  const conCasos = (que) => (casos, ...mas) => { if (Array.isArray(casos) && "raw" in casos) throw new TypeError("En el laboratorio, it.each() recibe una lista: it.each([ … ])(nombre, función)"); return (nombre, f) => casos.forEach((c) => { const v = Array.isArray(c) ? c : [c]; que(formato(nombre, v), () => f(...v)); }); };
  it.each = conCasos(it); describe.each = conCasos(describe);
  it.skip = (nombre) => { actual.hijos.push({ nombre: String(nombre), f: null }); }; it.todo = it.skip; describe.skip = () => {};
  it.only = it; describe.only = describe;
  class DateFalso extends DateReal { constructor(...a) { if (a.length) super(...a); else super(DateFalso.now()); } static now() { return ahora === null ? DateReal.now() : ahora; } }
  const vi = {
    fn, spyOn, isMockFunction, clearAllMocks: () => (clearAllMocks(), vi), resetAllMocks: () => (resetAllMocks(), vi), restoreAllMocks: () => (restoreAllMocks(), vi),
    mocked: (f) => f,
    mock: (ruta, fabrica) => {
      const clave = Object.keys(modulos).find((k) => String(ruta).replace(/\.ts$/, "").endsWith(k));
      if (!clave) { estado.avisos.push(`vi.mock("${ruta}"): en este laboratorio no existe ese módulo. Revisa la ruta.`); return; }
      const propios = fabrica ? fabrica() : {};
      Object.entries(modulos[clave]).forEach(([n, poner]) => poner(n in propios ? propios[n] : fn()));
    },
    useFakeTimers: () => { estado.falsos = true; if (ahora === null) ahora = DateReal.now(); return vi; },
    useRealTimers: () => { estado.falsos = false; ahora = null; return vi; },
    setSystemTime: (f) => { if (!estado.falsos) throw new Error("Llama antes a vi.useFakeTimers()."); ahora = new DateReal(f).getTime(); return vi; },
    advanceTimersByTime: (ms) => { if (ahora !== null) ahora += ms; reloj.avanzarYa(ms); return vi; },
    advanceTimersByTimeAsync: async (ms) => { if (ahora !== null) ahora += ms; await reloj.avanzar(ms); return vi; },
  };
  /** esperar(promesa): termina cuando lo hace la promesa, o falla si tarda demasiado */
  async function ejecutar(esperar) {
    const r = [];
    const correr = async (f) => { const v = f(); if (v && typeof v.then === "function") await esperar(v, estado); };
    const cadena = (g, k) => (g ? (k === "antes" ? [...cadena(g.padre, k), ...g[k]] : [...g[k], ...cadena(g.padre, k)]) : []);
    const recorrer = async (g, ruta) => {
      for (const f of g.antesDeTodo) await correr(f);
      for (const h of g.hijos) {
        if (h.hijos) { await recorrer(h, [...ruta, h.nombre]); continue; }
        const p = { nombre: [...ruta, h.nombre].join(" > "), ok: true, error: null, omitida: !h.f };
        if (h.f) {
          let llamadas = 0;
          estado.contar = () => { llamadas++; };
          try { for (const f of cadena(g, "antes")) await correr(f); await correr(h.f); } catch (e) { p.ok = false; p.error = e; }
          try { for (const f of cadena(g, "despues")) await correr(f); } catch (e) { if (p.ok) { p.ok = false; p.error = e; } }
          p.comprobaciones = llamadas; estado.contar = null;
        }
        r.push(p);
      }
      for (const f of g.despuesDeTodo) await correr(f);
    };
    await recorrer(raiz, []);
    estado.falsos = false; ahora = null;
    return r;
  }
  const contado = Object.assign((v, m) => { if (estado.contar) estado.contar(); return expect(v, m); }, expect);
  const gancho = (k) => (f) => { actual[k].push(f); };
  return { api: { describe, it, test: it, expect: contado, vi, beforeEach: gancho("antes"), afterEach: gancho("despues"), beforeAll: gancho("antesDeTodo"), afterAll: gancho("despuesDeTodo"), mount, shallowMount, flushPromises, enableAutoUnmount, Date: DateFalso }, ejecutar, estado };
}
globalThis.Pruebas = { nuevo, config };
