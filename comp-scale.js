// comp-scale.js — conversió única entre les notes competencials (0–4) i l'escala 0–10.
// És LINEAL i exacta: 10 = 4 i 0 = 0, la resta proporcional (7 → 2,8 · 2,8 → 7). Els trams NA/AS/AN/AE de Configuració
// només decideixen l'etiqueta i el color d'una nota competencial; no canvien aquesta conversió.
(function () {
  const ORDER = ['NA', 'AS', 'AN', 'AE'];
  const DEFAULT = { NA: { min: 0, max: 2 }, AS: { min: 2, max: 2.5 }, AN: { min: 2.5, max: 3 }, AE: { min: 3, max: 4 } };
  let _t = null;
  const valid = t => !!t && ORDER.every(k => t[k] && isFinite(t[k].min) && isFinite(t[k].max));
  const trams = () => (valid(_t) ? _t : DEFAULT);
  const th = () => { const c = window.AvaluConfig && window.AvaluConfig.get && window.AvaluConfig.get().th; return c && isFinite(c.red) && isFinite(c.yellow) && isFinite(c.green) ? c : { red: 5, yellow: 7, green: 9 }; };
  const edges = () => { const t = th(); return [0, t.red, t.yellow, t.green, 10]; };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  const compToTen = v => clamp(Number(v), 0, 4) * 2.5;   // 0–4 → 0–10
  const tenToComp = x => clamp(Number(x), 0, 10) * 0.4;  // 0–10 → 0–4
  // Assoliment (NA/AS/AN/AE) d'una nota 0–4 segons els trams configurats: [min,max), l'últim tram inclou el màxim
  const level = v => {
    v = Number(v); if (!isFinite(v)) return null; const T = trams();
    for (let i = 0; i < 4; i++) { const r = T[ORDER[i]]; if (v >= r.min && (v < r.max || i === 3)) return ORDER[i]; }
    return v < T.NA.min ? 'NA' : 'AE';
  };
  window.AvaluCompScale = { level, set: t => { if (valid(t)) _t = t; }, get: trams, compToTen, tenToComp, DEFAULT };
})();
