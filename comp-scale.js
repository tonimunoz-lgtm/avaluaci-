// comp-scale.js — escala única per passar entre les notes competencials (0–4) i l'escala 0–10.
// Segueix la configuració de trams NA/AS/AN/AE del professor (Configuració → Avaluació competencial) i els
// llindars de color 0–10 (Configuració → colors): cada tram competencial ocupa exactament la franja 0–10 del mateix color
//   NA → 0 .. llindar vermell · AS → vermell .. groc · AN → groc .. verd clar · AE → verd clar .. 10
// i dins de cada franja la conversió és proporcional. Així un tram i el seu color 0–10 sempre coincideixen, tant si els
// trams són els de per defecte com si el professor els ha canviat.
(function () {
  const ORDER = ['NA', 'AS', 'AN', 'AE'];
  const DEFAULT = { NA: { min: 0, max: 2 }, AS: { min: 2, max: 2.5 }, AN: { min: 2.5, max: 3 }, AE: { min: 3, max: 4 } };
  let _t = null;
  const valid = t => !!t && ORDER.every(k => t[k] && isFinite(t[k].min) && isFinite(t[k].max));
  const trams = () => (valid(_t) ? _t : DEFAULT);
  const th = () => { const c = window.AvaluConfig && window.AvaluConfig.get && window.AvaluConfig.get().th; return c && isFinite(c.red) && isFinite(c.yellow) && isFinite(c.green) ? c : { red: 5, yellow: 7, green: 9 }; };
  const edges = () => { const t = th(); return [0, t.red, t.yellow, t.green, 10]; };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  // 0–4 (segons els trams) → 0–10
  function compToTen(v) {
    v = clamp(Number(v), 0, 4); const T = trams(), E = edges();
    for (let i = 0; i < 4; i++) {
      const r = T[ORDER[i]];
      if (v < r.max || i === 3) { const span = r.max - r.min; const f = span > 0 ? clamp((v - r.min) / span, 0, 1) : 0; return E[i] + f * (E[i + 1] - E[i]); }
    }
    return 0;
  }
  // 0–10 → 0–4 (inversa de l'anterior)
  function tenToComp(x) {
    x = clamp(Number(x), 0, 10); const T = trams(), E = edges();
    for (let i = 0; i < 4; i++) {
      if (x < E[i + 1] || i === 3) { const span = E[i + 1] - E[i]; const f = span > 0 ? clamp((x - E[i]) / span, 0, 1) : 0; const r = T[ORDER[i]]; return r.min + f * (r.max - r.min); }
    }
    return 0;
  }
  window.AvaluCompScale = { set: t => { if (valid(t)) _t = t; }, get: trams, compToTen, tenToComp, DEFAULT };
})();
