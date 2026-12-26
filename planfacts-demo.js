// The race on planfacts.html: one made-up 112-page proposal, typed in by hand
// on one side and filled by Planfacts (then checked by a reviewer) on the other.
// Every company, plan and number is invented. Runs only while it is on screen.
(() => {
  const root = document.getElementById('demo');
  if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => root.querySelector(s);
  const body = $('.doc-body'), pageEl = $('.doc-page');
  const handHead = $('.hand-status'), aiHead = $('.ai-status');
  const PAGES = 112;

  // --- a seeded random source, so each fluff page looks the same every loop -----
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const WORDS = ('the insured coverage shall employee benefit provision policyholder eligible amount premium ' +
    'effective date under this plan any period of continuous active work will be reduced accordance with ' +
    'schedule except as provided herein subject to the limitations exclusions conversion portability claim ' +
    'proof of loss evidence insurability beneficiary designation accidental dismemberment covered loss').split(' ');
  const sentence = () => {
    const w = Array.from({ length: 9 + Math.floor(rnd() * 14) }, () => pick(WORDS));
    w[0] = w[0][0].toUpperCase() + w[0].slice(1);
    return w.join(' ') + '.';
  };
  const para = (k) => `<p>${Array.from({ length: k }, sentence).join(' ')}</p>`;
  const SECTIONS = ['DEFINITIONS', 'GENERAL PROVISIONS', 'CONVERSION PRIVILEGE', 'PORTABILITY', 'CLAIMS PROCEDURES',
    'EXCLUSIONS', 'CONTINUATION OF COVERAGE', 'STATE AMENDATORY PROVISIONS', 'ERISA INFORMATION', 'COORDINATION OF BENEFITS'];
  const textPage = () => `<h6>${pick(SECTIONS)}</h6><div class="cols">${para(4)}${para(3)}${para(5)}${para(3)}</div>`;
  const ratePage = () => {
    const bands = ['Under 25', '25-29', '30-34', '35-39', '40-44', '45-49', '50-54', '55-59', '60-64', '65-69', '70-74', '75+'];
    const r = (b) => (b * (0.8 + rnd() * 0.4)).toFixed(3);
    return `<h6>RATE EXHIBIT - MONTHLY RATES PER $1,000</h6><table class="dense"><thead>` +
      `<tr><th rowspan="2">Age band</th><th colspan="2">Basic Life</th><th colspan="2">AD&amp;D</th><th rowspan="2">Dep. Life<sup>4</sup></th></tr>` +
      `<tr><th>Cl. 1</th><th>Cl. 2</th><th>Cl. 1</th><th>Cl. 2</th></tr></thead><tbody>` +
      bands.map((b, i) => `<tr><td>${b}</td><td>${r(0.05 + i * 0.06)}</td><td>${r(0.06 + i * 0.07)}</td><td>${r(0.02)}</td><td>${r(0.025)}</td><td>${r(0.4)}</td></tr>`).join('') +
      `</tbody></table><p class="fn"><sup>4</sup> Composite rate. Rates guaranteed for 24 months subject to the provisions on page 63.</p>`;
  };
  const filler = (p) => (p % 3 === 0 ? ratePage() : textPage());

  const PAGE_HTML = {
    1: `<h4>GROUP LIFE AND AD&amp;D PROPOSAL</h4><p class="sm">Prepared for Example Co. &middot; Proposal #A-2291-07 &middot; Effective January 1</p>` +
      `<p data-l="carrier">Underwritten by Acme Life Insurance Company, a stock company</p>` + para(3) +
      `<p data-l="product">This proposal includes: Basic Life and Accidental Death &amp; Dismemberment (AD&amp;D)</p>` + para(4),
    2: `<h6 data-l="plan">SCHEDULE OF BENEFITS - BASIC LIFE AND AD&amp;D</h6><table class="dense"><thead>` +
      `<tr><th rowspan="2">Class</th><th rowspan="2">Description</th><th colspan="2">Benefit amount</th><th rowspan="2">GI<sup>1</sup></th></tr>` +
      `<tr><th>Life</th><th>AD&amp;D<sup>2</sup></th></tr></thead><tbody>` +
      `<tr data-l="c1"><td>1</td><td>All active full-time salaried employees</td><td>2x annual earnings to a max of $300,000</td><td>Equal to Life</td><td>$150,000</td></tr>` +
      `<tr data-l="c2"><td>2</td><td>All active hourly employees working 30+ hrs</td><td>$25,000</td><td>Equal to Life</td><td>$25,000</td></tr>` +
      `<tr><td>3</td><td>Retirees under age 65<sup>3</sup></td><td>$5,000</td><td>N/A</td><td>N/A</td></tr></tbody></table>` +
      `<p class="fn"><sup>1</sup> Guarantee issue. Amounts above GI require evidence of insurability. <sup>2</sup> AD&amp;D amount reduces with Life per the Age Reduction Schedule. <sup>3</sup> Class 3 closed to new entrants.</p>` + para(3),
    9: `<h6>AGE REDUCTION SCHEDULE</h6><table class="dense"><thead><tr><th>Attained age</th><th>Life amount reduces to</th><th>Applies to</th></tr></thead><tbody>` +
      `<tr><td>65</td><td>65% of original</td><td>Classes 1, 2</td></tr><tr><td>70</td><td>50% of original</td><td>Classes 1, 2</td></tr>` +
      `<tr><td>75</td><td>35% of original</td><td>Classes 1, 2, 3</td></tr></tbody></table>` + para(5) + para(3),
    14: `<h6>ELIGIBILITY AND EFFECTIVE DATES</h6><table class="dense"><thead><tr><th>Class</th><th>Min. hours</th><th>Waiting period</th><th>Effective</th></tr></thead><tbody>` +
      `<tr data-l="w1"><td>1</td><td>30</td><td>1st of month after 30 days</td><td>Per Section 4</td></tr>` +
      `<tr data-l="w2"><td>2</td><td>30</td><td><sup>5</sup></td><td>Per Section 4</td></tr>` +
      `<tr><td>3</td><td>-</td><td>None</td><td>Date of retirement</td></tr></tbody></table>` +
      `<p class="fn" data-l="fn5"><sup>5</sup> To be confirmed by the policyholder at enrollment.</p>` + para(4),
    41: `<h6>AMENDMENT NO. 2 TO THE PROPOSAL</h6>` + para(2) +
      `<p data-l="amend">Effective January 1, the Class 2 Basic Life benefit amount shown in the Schedule of Benefits is increased from $25,000 to $50,000. The AD&amp;D amount is adjusted accordingly.</p>` + para(4),
  };

  // Field rows, top to bottom. `ai` is what Planfacts returns when it differs from
  // the right answer; `fix` marks the one the reviewer corrects.
  const ROWS = {
    carrier: { value: 'Acme Life', src: [1, '', 'Acme Life', ' Insurance Company'] },
    product: { value: 'Basic Life + AD&D', src: [1, '', 'Basic Life and Accidental Death & Dismemberment', ''] },
    plan: { value: 'Basic Life', src: [2, 'SCHEDULE OF BENEFITS - ', 'BASIC LIFE', ''] },
    c1life: { value: '2x earnings, max $300,000', src: [2, '', '2x annual earnings to a max of $300,000', ''] },
    c1add: { value: 'same as Life', src: [2, '', 'Equal to Life', ''] },
    c1wait: { value: '1st of month after 30 days', ai: '30 days', fix: true,
      src: [14, '1st of month after ', '30 days', ''], fixSrc: [14, '', '1st of month after 30 days', ''] },
    c2life: { value: '$50,000', src: [41, 'increased from $25,000 to ', '$50,000', ''] },
    c2add: { value: 'same as Life', src: [2, '', 'Equal to Life', ''] },
    c2wait: { value: 'not stated', src: [14, '', 'To be confirmed', ' by the policyholder'] },
  };
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // A Planfacts field: the value, then the page and the text it was taken from.
  function aiHTML(k, fixed) {
    const r = ROWS[k];
    const [pg, pre, hit, post] = fixed && r.fixSrc ? r.fixSrc : r.src;
    const v = fixed && r.fix ? `<s>${esc(r.ai)}</s> ${esc(r.value)}` : esc(r.ai || r.value);
    return `<span class="v">${v}</span><span class="src"><b>p. ${pg}</b> ${esc(pre)}<mark>${esc(hit)}</mark>${esc(post)}</span>`;
  }
  const ORDER = Object.keys(ROWS);

  // --- a clock that only runs while the figure is on screen --------------------
  let run = 0, visible = false;
  function sleep(ms, id) {
    if (id !== run) return Promise.reject(new Error('cancelled'));
    if (reduce) return Promise.resolve();
    return new Promise((resolve, reject) => {
      let left = ms, last = performance.now();
      const tick = (now) => {
        if (id !== run) return reject(new Error('cancelled'));
        if (visible && !document.hidden) left -= now - last;
        last = now;
        if (left <= 0) resolve(); else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  const cell = (key, side) => root.querySelector(`tr[data-k="${key}"] .${side}`);

  // --- by hand: flip to the right page, find the line, type it in --------------
  let shown = 0, handDone = 0;
  async function page(p, id) {
    if (p === shown) return;
    body.classList.add('flip');
    await sleep(150, id);
    seed = 7 + p;
    body.innerHTML = PAGE_HTML[p] || filler(p);
    // Fill the rest of the page with boilerplate, like a real one.
    for (let k = 0; k < 12 && body.scrollHeight <= body.clientHeight; k++) body.insertAdjacentHTML('beforeend', para(3));
    pageEl.textContent = `page ${p} / ${PAGES}`;
    shown = p;
    body.classList.remove('flip');
    await sleep(150, id);
  }
  async function look(line, ms, id) {
    body.querySelectorAll('[data-l]').forEach((e) => e.classList.toggle('look', e.dataset.l === line));
    await sleep(ms, id);
  }
  async function type(key, text, id) {
    const c = cell(key, 'hand');
    const retype = c.textContent !== '...';
    c.classList.add('typing');
    if (retype) { // select the old value, then type over it
      c.classList.add('selected');
      await sleep(450, id);
      c.classList.remove('selected');
    }
    c.textContent = '';
    for (const ch of text) { c.textContent += ch; await sleep(95, id); }
    c.classList.replace('typing', 'filled');
    if (!retype) handDone++;
    handHead.textContent = `typing... ${handDone}/${ORDER.length}`;
    await sleep(250, id);
  }
  async function byHand(id) {
    handHead.textContent = `typing... 0/${ORDER.length}`;
    await page(1, id);
    await look('carrier', 900, id); await type('carrier', 'Acme Life', id);
    await look('product', 700, id); await type('product', 'Basic Life + AD&D', id);
    await page(2, id);
    await look('plan', 700, id); await type('plan', 'Basic Life', id);
    await look('c1', 1000, id); await type('c1life', '2x earnings, max $300,000', id);
    await type('c1add', 'same as Life', id);
    // Where is the waiting period? Not on 6, not on 9...
    await page(6, id); await look('', 500, id);
    await page(9, id); await look('', 600, id);
    await page(14, id);
    await look('w1', 800, id); await type('c1wait', '1st of month after 30 days', id);
    await page(2, id);
    await look('c2', 900, id); await type('c2life', '$25,000', id);
    await type('c2add', 'same as Life', id);
    await page(14, id);
    await look('w2', 700, id); await look('fn5', 900, id); await type('c2wait', 'not stated', id);
    // Skimming the rest for anything that changes a value.
    handHead.textContent = `checking the rest... ${handDone}/${ORDER.length}`;
    for (const p of [24, 31, 39]) { await page(p, id); await look('', 350, id); }
    await page(41, id);
    await look('amend', 1300, id); await type('c2life', '$50,000', id);
    await look('', 0, id);
    handHead.textContent = `done ${ORDER.length}/${ORDER.length}`;
    handHead.classList.add('done');
  }

  // --- Planfacts fills everything, then a reviewer checks it -------------------
  async function planfacts(id) {
    aiHead.textContent = `reading ${PAGES} pages`;
    aiHead.classList.add('busy');
    await sleep(2500, id);
    aiHead.classList.remove('busy');
    let n = 0;
    for (const k of ORDER) {
      const c = cell(k, 'ai');
      c.innerHTML = aiHTML(k, false);
      c.classList.add('in');
      if (k === 'c2wait') c.classList.add('null');
      aiHead.textContent = `filled ${++n}/${ORDER.length}`;
      await sleep(150, id);
    }
    aiHead.textContent = 'reviewer checking';
    aiHead.classList.add('busy');
    await sleep(150, id);
    for (const k of ORDER) {
      const c = cell(k, 'ai');
      if (ROWS[k].fix) {
        c.classList.add('editing');
        await sleep(200, id);
        c.innerHTML = aiHTML(k, true);
        c.classList.replace('editing', 'edited');
        await sleep(300, id);
      }
      c.classList.add('ok');
      await sleep(60, id);
    }
    aiHead.classList.remove('busy');
    aiHead.textContent = 'reviewed, 1 fix';
    aiHead.classList.add('done');
  }

  function reset() {
    shown = 0; handDone = 0;
    for (const k of ORDER) {
      for (const side of ['hand', 'ai']) {
        const c = cell(k, side);
        c.className = side;
        c.textContent = '...';
      }
    }
    handHead.className = 'hand-status'; aiHead.className = 'ai-status';
    handHead.textContent = ''; aiHead.textContent = '';
  }

  async function loop() {
    const id = ++run;
    reset();
    try {
      await Promise.all([byHand(id), planfacts(id)]);
      await sleep(4000, id);
      loop();
    } catch { /* restarted */ }
  }

  if (reduce) {
    // No motion: show where the race stands just after the reviewer finishes.
    run = 1; reset();
    page(14, 1).then(() => look('w1', 0, 1));
    for (const k of ['carrier', 'product', 'plan']) { cell(k, 'hand').textContent = ROWS[k].value; cell(k, 'hand').classList.add('filled'); }
    handDone = 3;
    handHead.textContent = `typing... 3/${ORDER.length}`;
    planfacts(1);
    return;
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '0px 0px -35% 0px' }).observe(root);
  loop();
})();
