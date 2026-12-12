// Automatischer Durchlauf: Ein einfacher Bot spielt ohne Cheats (normale Laufgeschwindigkeit)
// bis zum Sieg oder Spielende und protokolliert Aufgaben, Nächte und Vorräte.
// Er nutzt auch Futterstelle, Automatisierung, Fertigkeiten und Forschung.
// Aufruf: node tests/bot-durchlauf.js   (benötigt Playwright mit Chromium)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
  await p.evaluate(() => localStorage.clear());
  await p.click('#bStart'); if (process.env.KIDS) await p.click('#vKids'); await p.click('#bGo'); await p.waitForTimeout(200);
  // Standortwahl (Zufallskarte): wahlweise zufälliger Ort per Umgebungsvariable SITE=rnd
  if (await p.isVisible('#bSiteOk')){ if (process.env.SITE === 'rnd') await p.click('#bSiteRnd'); await p.click('#bSiteOk'); }
  await p.waitForTimeout(300); await p.evaluate(() => LG.endIntro && LG.endIntro());
  const log = await p.evaluate(() => {
    const G = LG.G, h = G.hero, F = G.fish, FZ = LG.FZ, out = [];
    let lastQ = -1, lastN = -1, deaths = 0, wasDead = false, tgt = null, tgtPad = null;
    const lvl = id => G.buildings[id].level;
    const order = ['furnace', 'tent1', 'lumber', 'mine', 'academy', 'fishzone', 'angler', 'cook', 'server', 'market', 'wall', 'hunter', 'forester', 'furnace', 'tent2', 'tower1', 'wall', 'forge', 'hunter',
      'fence', 'angler', 'cook', 'server', 'saw', 'hunter2', 'tent3', 'tower2', 'barracks', 'furnace', 'lumber', 'mine', 'smoke', 'workshop', 'market', 'rail', 'wall', 'tent1', 'tent2', 'tower1', 'forge', 'hunter', 'saw',
      'fence', 'angler', 'cook', 'server', 'furnace', 'tent3', 'workshop', 'market', 'tent1', 'tent2', 'tent3', 'wall', 'furnace', 'forge'];
    const skillPref = ['g2', 'g1', 'a1', 'k1', 'g3', 'a2', 'k3', 'a3', 'g4', 'k2', 'a4', 'k4'];
    const techPref = ['f1', 'w1', 'f2', 'd1', 'w2', 'f4', 'd2', 'f3', 'w4', 'd3', 'w3', 'f5', 'd4'];
    const padOf = id => { if (LG.needsPlace && LG.needsPlace(id)) LG.autoPlace(id); return LG.padPos(id); };
    const affordable = id => { const pp = padOf(id); if (!pp) return false; const c = LG.getCost(id), b = G.buildings[id]; return Object.keys(c).every(k => (G.stock[k] || 0) + h.carry.filter(x => x === k).length + (b.paid[k] || 0) >= c[k]); };
    for (let i = 0; i < 30 * 60 * 32 && !G.over && !G.won; i++){
      if (i % 15 === 0){
        // Gestrandet-Start: Werkzeug von Hand herstellen, sobald genug Holz da ist
        if (LG.handCraft){ LG.handCraft('axe'); LG.handCraft('pick'); LG.handCraft('rod'); }
        // Punkte und Forschung ausgeben
        for (const id of skillPref) LG.buySkill(id);
        if (G.stock.coins > 140) for (const id of techPref) LG.buyTech(id);
        const q = (LG.QL ? LG.QL() : LG.QUESTS)[G.questIdx], qt = q && q.tgt ? q.tgt() : null, home = { x: 0, y: 125 };
        let t = null;
        const manualFish = lvl('fishzone') && !lvl('server') && !G.isNight;
        if (h.warmth < 35 || h.hp < 45) t = home;
        else if (G.isNight && !G.blizzard){ const e = G.enemies.filter(e => e.kind !== 'hare' && e.kind !== 'deer' && e.kind !== 'totem' && e.camp === undefined && !e.flee).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))[0]; t = e && Math.hypot(e.x, e.y) < G.heat ? e : home; }
        else if (G.isNight) t = home;
        else if (G.enemies.some(e => e.kind === 'raider' && e.raid && !e.flee && Math.hypot(e.x, e.y) < G.heat + 250)){ const e = G.enemies.filter(e => e.kind === 'raider' && e.raid && !e.flee).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0]; t = e; }
        else {
          // Laufend bauen, aber Rohstoffe für das nächste wichtige Gebäude zurücklegen
          const reachable = id => { const c = LG.getCost(id), b = G.buildings[id]; return Object.keys(c).every(k => {
            const have = (G.stock[k] || 0) + (b.paid[k] || 0); if (have >= c[k] || k === 'wood' || k === 'coal') return true;
            if (k === 'meat') return lvl('hunter') > 0 || lvl('smoke') > 0; if (k === 'plank') return lvl('saw') > 0; if (k === 'coins') return lvl('server') > 0; return false; }); };
          const prio = ['bench', 'lumber', 'forester', 'mine', 'fishzone', 'angler', 'cook', 'server', 'market', 'hunter', 'wall', 'academy', 'saw', 'smoke', 'workshop', 'rail'];
          const reserveFor = prio.find(id => lvl(id) === 0 && padOf(id) && reachable(id) && !affordable(id));
          const reserve = reserveFor ? LG.getCost(reserveFor) : {};
          const affordableR = id => { if (!padOf(id)) return false; const c = LG.getCost(id), b = G.buildings[id]; return Object.keys(c).every(k => (G.stock[k] || 0) + h.carry.filter(x => x === k).length + (b.paid[k] || 0) - (id === reserveFor ? 0 : (reserve[k] || 0)) >= c[k]); };
          const goalNeedsCoal = reserveFor && (reserve.coal || 0) > G.stock.coal;
          const pad = (F.broken && affordable('fence')) ? 'fence' : prio.find(id => lvl(id) === 0 && padOf(id) && affordable(id)) || order.find(affordableR);
          tgtPad = pad || null;
          const needStone = LG.owns0 && G.crash && !(LG.owns0('axe') && LG.owns0('pick')) && h.carry.filter(x => x === 'stone').length < (LG.owns0('axe') ? 3 : 5);
          if (needStone) t = G.nodes.filter(n => n.type === 'stone' && n.amount > 0).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0]; // Feldsteine für die Handwerkzeuge
          else if (pad) t = padOf(pad);
          else if (LG.owns0 && lvl('bench') && !LG.owns0('rod') && G.stock.wood >= 8) t = LG.padPos('bench'); // zur Werkbank gehen und dort die Angel bauen
          else if (qt && qt.mode === 'frozen') t = qt;
          else if (G.survivors.some(s => s.mode === 'follow')) t = home;
          else if (manualFish && h.carry.includes('portion')) t = { x: FZ.counter.x, y: FZ.counter.y + 30 };
          else if (manualFish && (h.carry.includes('fish') || F.tIn > 0 || F.tOut > 0)) t = { x: FZ.table.x, y: FZ.table.y + 50 };
          else if (manualFish && h.carry.length < 6) t = { x: F.holes[0].x + 22, y: F.holes[0].y + 20 };
          else if (h.carry.length >= h.cap || (manualFish && h.carry.length)) t = home;
          else {
            const needCoal = (lvl('furnace') >= 1 && G.stock.coal < 15) || goalNeedsCoal;
            const nodes = G.nodes.filter(n => n.amount > 0 && n.type === (needCoal || (qt && qt.type === 'coal') ? 'coal' : 'tree'));
            nodes.sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y));
            t = nodes[0];
            const fz = G.survivors.filter(s => s.mode === 'frozen').sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))[0];
            const beds = (lvl('tent1') + lvl('tent2') + lvl('tent3')) * 2;
            if (fz && Math.hypot(fz.x, fz.y) < 800 && G.survivors.filter(s => s.mode !== 'frozen').length < beds + 1) t = fz;
          }
        }
        tgt = t;
      }
      if (tgt){ const via = LG.viaGate(h, tgt.x, tgt.y) || tgt; const dx = via.x - h.x, dy = via.y - h.y, d = Math.hypot(dx, dy); window.__botVec = d > (via === tgt ? 20 : 6) ? [dx / d, dy / d] : [0, 0]; }
      // Lücken im Lagerzaun tagsüber reparieren
      if (i % 15 === 0 && !G.isNight && G.buildings.wall.level){ const gap = G.wall.hp.findIndex(v => v <= 0); if (gap >= 0 && G.stock.wood > 5){ const a = gap * Math.PI * 2 / 48; tgt = { x: Math.cos(a) * (LG.WR - 25), y: Math.sin(a) * (LG.WR - 25) }; } }
      LG.update(1 / 30);
      // Am Bauplatz angekommen: wie ein Mensch auf „Ausbauen“ drücken
      if (tgtPad && i % 5 === 0){ const pp = LG.padPos(tgtPad); if (pp && Math.hypot(h.x - pp.x, h.y - pp.y) < 50 && LG.tryUpgrade(tgtPad)) tgtPad = null; }
      if (h.dead && !wasDead) deaths++; wasDead = h.dead;
      if (G.questIdx !== lastQ){ lastQ = G.questIdx; out.push(`t=${G.t.toFixed(0)}s Aufgabe ${G.questIdx + 1}: ${((LG.QL ? LG.QL() : LG.QUESTS)[G.questIdx] || { t: 'ENDE' }).t}`); }
      if (G.nightsSurvived !== lastN){ lastN = G.nightsSurvived; out.push(`t=${G.t.toFixed(0)}s Nächte=${G.nightsSurvived} Brennstoff=${G.fuel.toFixed(0)} Lager=${JSON.stringify(G.stock)} Leute=${G.survivors.filter(s => s.mode !== 'frozen').length} Gefüttert=${F.fedTotal} Stufe=${h.level} Tode=${deaths}`); }
    }
    out.push(`ENDE t=${G.t.toFixed(0)} verloren=${G.over} gewonnen=${G.won} Tode=${deaths} Zaunbrüche-aktuell=${F.broken}`);
    out.push('Gebäude: ' + Object.values(G.buildings).map(b => b.id + ':' + b.level).join(' '));
    out.push('Zaun: Stufe ' + G.buildings.wall.level + ', Lücken ' + G.wall.hp.filter(v => v <= 0).length + ' · Bretter gesägt ' + G.planksMade + ' · Vorräte ' + G.rationsMade + ' · Kapitel ' + G.chapter);
    out.push('Fertigkeiten: ' + JSON.stringify(G.skills) + ' Forschung: ' + JSON.stringify(G.tech) + ' Meilensteine: ' + G.miles.join(','));
    return out;
  });
  console.log(log.join('\n')); console.log('Fehler:', errs.length ? errs : 'keine');
  await b.close();
})();
