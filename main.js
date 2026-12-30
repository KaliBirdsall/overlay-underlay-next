// Overlay / Underlay: next iteration mockup.
// Wipe the paint away to uncover the first version of David's portrait of the Lavoisiers.
// Plain JavaScript, no libraries. Built with Claude.
(() => {
  let wipeOff = null;
  const setWipe = (el) => {
      if (wipeOff) { wipeOff(); wipeOff = null; }
      if (!el) return;
      const q = (k) => el.querySelector('[data-wp-' + k + ']'), fig = el.parentNode;
      const art = q('art'), top = q('top'), fx = q('fx'), hint = q('hint'), cap = q('cap'), play = q('play'), ring = q('ring'), pctEl = q('pct'), bar = q('bar'), all = q('all'), reset = q('reset'), live = fig.querySelector('[data-wp-live]');
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const CL = .0989, CT = .16, CR = .9002, CB = .922;
      const img = new Image(); img.src = 'images/wipe-top.webp';
      const tc = top.getContext('2d', { willReadFrequently: true }), xc = fx.getContext('2d');
      let W = 0, H = 0, FW = 0, FH = 0, dpr = 1, ready = false, raf = 0, vis = false, parts = [], last = null, pct = 0, said = 0, playing = false, t0 = 0, pos = 0, ci = 0, sweep = null;
      const lines = ['Take a moment to look at this portrait of Antoine and Marie Anne Lavoisier, painted in 1788.', 'In 2019, scans revealed a different first version hidden beneath the surface.', 'Marie Anne once wore an extravagant hat with ribbons and flowers.', 'Tall shelves stood behind them, later painted out.', 'This is the portrait David painted first, hidden for more than 230 years.'], steps = [0, .03, .25, .55, .95];
      const fit = () => {
        dpr = Math.min(2, window.devicePixelRatio || 1); W = art.clientWidth; H = art.clientHeight; FW = el.clientWidth; FH = el.clientHeight;
        const scr = fx.parentNode; fx.width = scr.clientWidth * dpr; fx.height = scr.clientHeight * dpr;
        top.width = W * dpr; top.height = H * dpr; if (ready) paint();
      };
      let src = null; const paint = () => { tc.globalCompositeOperation = 'source-over'; tc.clearRect(0, 0, top.width, top.height); tc.drawImage(img, 0, 0, top.width, top.height); try { src = tc.getImageData(0, 0, top.width, top.height).data; } catch (er) { src = null; } pct = 0; said = 0; meter(); };
      const tryEl = fig.querySelector('.try-it'), tried = () => { if (tryEl) tryEl.classList.add('tried'); };
      const meter = () => { const p = Math.round(pct * 100); if (p > 0) tried(); pctEl.textContent = p + '%'; bar.style.width = p + '%'; const m = [25, 50, 75, 100].filter((v) => p >= v).pop() || 0; if (m > said) { said = m; live.textContent = m === 100 ? 'The whole first version is uncovered.' : m + ' percent uncovered.'; } let st = 0; steps.forEach((v, k) => { if (pct >= v) st = k; }); goal = Math.max(goal, st); step(); };
      let goal = 0, capT = 0, capTm = 0;
      const showCap = (t) => { cap.style.opacity = '0'; setTimeout(() => { cap.textContent = t; cap.style.opacity = '1'; }, 300); capT = performance.now(); };
      const step = () => { if (capTm || ci >= goal) return; const wait = 4200 - (performance.now() - capT); if (wait > 0) { capTm = setTimeout(() => { capTm = 0; step(); }, wait); return; } ci += 1; showCap(lines[ci]); if (ci < goal) capTm = setTimeout(() => { capTm = 0; step(); }, 4200); };
      const capTo = (k) => { clearTimeout(capTm); capTm = 0; goal = k; ci = k; showCap(lines[k]); };
      const measure = () => {
        const x0 = Math.round(CL * top.width), y0 = Math.round(CT * top.height), w = Math.round((CR - CL) * top.width), h = Math.round((CB - CT) * top.height); if (w < 4 || h < 4) return;
        const d = tc.getImageData(x0, y0, w, h).data; let gone = 0, n = 0; for (let i = 3; i < d.length; i += 4 * 37) { n++; if (d[i] < 40) gone++; } pct = Math.min(1, gone / n / .97); meter();
      };
      let mt = 0; const soon = () => { if (!mt) mt = setTimeout(() => { mt = 0; measure(); }, 160); };
      const inside = (x, y) => x > CL * W && x < CR * W && y > CT * H && y < CB * H;
      const dab = (x, y, r, few) => {
        const X = x * dpr, Y = y * dpr, R = r * dpr;
        if (!still && src && parts.length < 450) { const n = few ? 1 : 3; for (let k = 0; k < n; k++) { const a = Math.random() * Math.PI * 2, rr = Math.random() * R * .8, sx = Math.round(X + Math.cos(a) * rr), sy = Math.round(Y + Math.sin(a) * rr); if (sx < 0 || sy < 0 || sx >= top.width || sy >= top.height) continue; const o = (sy * top.width + sx) * 4, px = [src[o], src[o + 1], src[o + 2], src[o + 3]]; if (px[3] < 60) continue; const ox = art.offsetLeft, oy = art.offsetTop; parts.push({ x: ox * dpr + sx, y: oy * dpr + sy, vx: (Math.cos(a) * 18 + (Math.random() - .5) * 30) * dpr, vy: (-22 - Math.random() * 38) * dpr, s: (.7 + Math.random() * 1.5) * dpr, sp: Math.random() < .22, r: Math.random() * 6.3, vr: (Math.random() - .5) * 6, life: 0, max: .9 + Math.random() * .9, c: 'rgb(' + px[0] + ',' + px[1] + ',' + px[2] + ')', sw: Math.random() * 6.3 }); } }
        tc.globalCompositeOperation = 'destination-out'; const g = tc.createRadialGradient(X, Y, R * .35, X, Y, R); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); tc.fillStyle = g; tc.beginPath(); tc.arc(X, Y, R, 0, Math.PI * 2); tc.fill(); tc.globalCompositeOperation = 'source-over';
      };
      const stroke = (x, y, big) => {
        const r = big ? Math.max(22, W * .16) : Math.max(14, W * .085);
        tc.save(); tc.beginPath(); tc.rect(CL * top.width, CT * top.height, (CR - CL) * top.width, (CB - CT) * top.height); tc.clip();
        if (last) { const dx = x - last.x, dy = y - last.y, d = Math.hypot(dx, dy), st = Math.min(big ? 10 : 40, Math.max(1, Math.ceil(d / (r * (big ? .8 : .35))))); for (let i = 1; i <= st; i++) { const px = last.x + dx * i / st, py = last.y + dy * i / st; if (inside(px, py)) dab(px, py, r, big); } } else if (inside(x, y)) dab(x, y, r, big);
        tc.restore();
        last = { x, y }; if (!big) soon(); if (hint && !hint.classList.contains('gone')) hint.classList.add('gone'); kick();
      };
      const loc = (e) => { const b = art.getBoundingClientRect(); return { x: (e.clientX - b.left) * W / b.width, y: (e.clientY - b.top) * H / b.height }; };
      const onMove = (e) => { if (!ready) return; if (e.pointerType !== 'mouse' && !e.buttons) return; const p = loc(e); stroke(p.x, p.y); };
      const onLeave = () => { last = null; };
      const onDown = (e) => { if (e.pointerType !== 'mouse') { last = null; try { art.setPointerCapture(e.pointerId); } catch (er) {} } };
      const tick = (now) => {
        raf = -1; const dt = Math.min(.05, (now - (tick.l || now)) / 1000); tick.l = now;
        if (sweep) { const k = Math.min(1, (now - sweep.t0) / 2200), rows = 7, row = Math.min(rows - 1, Math.floor(k * rows)), f = k * rows - row, x = (row % 2 ? 1 - f : f) * (CR - CL) * W + CL * W, y = CT * H + (row + .5) / rows * (CB - CT) * H; stroke(x, y, true); pct = Math.max(pct, k * .95); meter(); if (k >= 1) { sweep = null; last = null; tc.save(); tc.globalCompositeOperation = 'destination-out'; tc.fillRect(CL * top.width, CT * top.height, (CR - CL) * top.width, (CB - CT) * top.height); tc.restore(); measure(); } }
        
        xc.clearRect(0, 0, fx.width, fx.height);
        for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life += dt; if (p.life >= p.max) { parts.splice(i, 1); continue; } p.vy -= 6 * dpr * dt; p.vx *= .985; p.x += (p.vx + Math.sin(p.life * 5 + p.sw) * 10 * dpr) * dt; p.y += p.vy * dt; p.r += p.vr * dt; const a = 1 - p.life / p.max; xc.save(); xc.translate(p.x, p.y); if (p.sp) { const tw = .45 + .55 * Math.abs(Math.sin(p.life * 14 + p.sw)), L = (1.6 + p.s) * (.6 + .4 * tw); xc.globalCompositeOperation = 'lighter'; xc.globalAlpha = a * tw; xc.fillStyle = '#FFF4D6'; xc.fillRect(-L, -.35 * dpr, L * 2, .7 * dpr); xc.fillRect(-.35 * dpr, -L, .7 * dpr, L * 2); xc.globalAlpha = a * tw * .5; xc.beginPath(); xc.arc(0, 0, .9 * dpr, 0, 6.283); xc.fill(); xc.globalCompositeOperation = 'source-over'; } else { xc.globalAlpha = a * a * .9; xc.fillStyle = p.c; xc.rotate(p.r); xc.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66 * (.6 + a * .4)); } xc.restore(); }
        xc.globalAlpha = 1;
        if (vis && (parts.length || sweep)) raf = requestAnimationFrame(tick); else { raf = 0; tick.l = 0; }
      };
      const kick = () => { if (!raf && vis) raf = requestAnimationFrame(tick); };
      
      const snd = new Audio(); snd.preload = 'none'; snd.src = 'audio/narration.mp3';
      const setPlay = (on) => { play.setAttribute('aria-pressed', on ? 'true' : 'false'); play.setAttribute('aria-label', on ? 'Pause narration' : 'Play narration, about 2 and a half minutes'); play.title = on ? 'Pause narration' : 'Play narration'; };
      const onPlay = () => { tried(); if (snd.paused) { const pr = snd.play(); setPlay(true); if (pr && pr.catch) pr.catch(() => setPlay(false)); } else { snd.pause(); setPlay(false); } };
      // when the narration says "As you can see from the X-ray…" (50.4s), the paint sweeps away by itself if it's still mostly covered
      let xDone = false; const X_AT = 50.4;
      const onTime = () => { const d = snd.duration || 141; ring.setAttribute('stroke-dashoffset', String(131.95 * (1 - Math.min(1, snd.currentTime / d)))); const t = snd.currentTime; if (t < X_AT - 1) xDone = false; else if (!xDone && t >= X_AT && t < X_AT + 4) { xDone = true; if (ready && !sweep && pct < .5) reveal(true); } };
      const onEnd = () => { setPlay(false); snd.currentTime = 0; ring.setAttribute('stroke-dashoffset', '131.95'); };
      snd.addEventListener('timeupdate', onTime); snd.addEventListener('ended', onEnd);
      const reveal = (showEnd) => { hint.classList.add('gone'); if (showEnd) capTo(lines.length - 1); else { clearTimeout(capTm); capTm = 0; goal = ci = lines.length - 1; capT = performance.now(); } if (still) { tc.save(); tc.globalCompositeOperation = 'destination-out'; tc.fillRect(CL * top.width, CT * top.height, (CR - CL) * top.width, (CB - CT) * top.height); tc.restore(); measure(); } else { last = null; sweep = { t0: performance.now() }; kick(); } };
      const onAll = () => { if (!ready) return; reveal(true); };
      const onReset = () => { if (!ready) return; sweep = null; last = null; parts = []; paint(); capTo(0); hint.classList.remove('gone'); live.textContent = 'The painting is restored.'; };
      const under = q('under'), scanBtns = Array.from(el.querySelectorAll('[data-wp-scan]'));
      const notes = { combined: 'Lead in white and mercury in red reveal the large feathered hat, with its ribbons and flowers.', lead: 'Lead white outlines the hidden hat and the tall shelves on the right, later painted out.', mercury: 'Mercury marks red vermilion: her ribbons, once red, his red cloak and the tablecloth.', iron: 'Iron in earth pigments shows the shelves, the desk\'s gilded trim and his coat buttons.', calcium: 'Calcium shows a larger glass instrument at upper right and the parquet floor beneath.' };
      scanBtns.forEach((b) => { const im2 = new Image(); im2.src = b.getAttribute('data-src'); });
      const onScan = (e) => { tried(); if (ready && !sweep && pct < .5) reveal(false); const b = e.currentTarget, k = b.getAttribute('data-wp-scan'); scanBtns.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); under.src = b.getAttribute('data-src'); cap.style.opacity = '1'; cap.textContent = notes[k]; live.textContent = b.textContent + ' scan. ' + notes[k]; };
      scanBtns.forEach((b) => b.addEventListener('click', onScan));
      img.onload = () => { ready = true; fit(); };
      art.addEventListener('pointermove', onMove); art.addEventListener('pointerleave', onLeave); art.addEventListener('pointerdown', onDown); art.addEventListener('pointerup', onLeave);
      play.addEventListener('click', onPlay); all.addEventListener('click', onAll); reset.addEventListener('click', onReset);
      const ro = 'ResizeObserver' in window ? new ResizeObserver(() => fit()) : null; if (ro) ro.observe(el); else fit();
      const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis) kick(); }, { threshold: 0 }) : null; if (io) io.observe(el); else vis = true;
      wipeOff = () => { if (raf > 0) cancelAnimationFrame(raf); clearTimeout(mt); if (ro) ro.disconnect(); if (io) io.disconnect(); art.removeEventListener('pointermove', onMove); art.removeEventListener('pointerleave', onLeave); art.removeEventListener('pointerdown', onDown); art.removeEventListener('pointerup', onLeave); play.removeEventListener('click', onPlay); clearTimeout(capTm); snd.pause(); snd.removeEventListener('timeupdate', onTime); snd.removeEventListener('ended', onEnd); snd.removeAttribute('src'); scanBtns.forEach((b) => b.removeEventListener('click', onScan)); all.removeEventListener('click', onAll); reset.removeEventListener('click', onReset); };
    };
  setWipe(document.querySelector('.wp-phone'));
})();
