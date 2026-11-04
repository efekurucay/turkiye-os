// Not listesi sayfası (not_listesi_op.aspx) OİBS ana sayfasında IFRAME1 içinde açılır;
// betik tüm çerçevelerde çalışır, yalnızca not kartları olan belgede devreye girer.
(() => {
  'use strict';

  const ROOT_ID = 'obsx-root';
  const OFF_KEY = 'obsx-off';

  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const empty = (s) => !s || /^-+$/.test(s);
  const num = (s) => {
    const n = parseFloat(String(s).replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  };

  function readOff() {
    try { return localStorage.getItem(OFF_KEY) === '1'; } catch { return false; }
  }
  function writeOff(off) {
    try { off ? localStorage.setItem(OFF_KEY, '1') : localStorage.removeItem(OFF_KEY); } catch {}
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // Kart başlığı: <span lblDersKod>CSE 301</span>(1) - Algorithms | Ort: .. Not: .. Durumu: <span>..</span> <a btnIstatistik>
  function parseCard(card) {
    const codeSpan = card.querySelector('span[id$="_lblDersKod"]');
    const head = card.querySelector('tr.ex-gh') || card;
    const headText = clean(head.textContent);
    const nameMatch = /\(\d+\)\s*-\s*([^|]+)/.exec(headText);

    const durumLabel = card.querySelector('span[id$="_lblCardDurum"]');
    let status = '';
    if (durumLabel) {
      let n = durumLabel.nextElementSibling;
      while (n && n.tagName !== 'SPAN') n = n.nextElementSibling;
      if (n) status = clean(n.textContent);
    }

    const exams = [];
    for (const row of card.querySelectorAll('tr.ex-i')) {
      const cells = row.querySelectorAll('td');
      if (cells.length < 4) continue; // "Kayıt Yok" satırı tek hücre
      const cell = (label, i) => row.querySelector(`td[data-label="${label}"]`) || cells[i];
      exams.push({
        name: clean(cell('Sınav Adı', 0).textContent),
        score: clean(cell('Not', 1).textContent),
        date: clean(cell('İlan Tarihi', 2).textContent),
        classAvg: clean(cell('Sınıf Ort.', 3).textContent),
        detail: (cell('Detay', 4) || row).querySelector('a, input, button'),
      });
    }

    return {
      code: codeSpan ? clean(codeSpan.textContent) : '',
      name: nameMatch ? clean(nameMatch[1]) : '',
      avg: clean(card.querySelector('.avg-badge')?.textContent),
      letter: clean(card.querySelector('.grade-badge')?.textContent),
      status,
      stats: card.querySelector('a[id$="_btnIstatistik"]'),
      exams,
    };
  }

  function letterTone(l) {
    if (/^(AA|BA|BB|CB|CC|G|YT|M)$/.test(l)) return 'good';
    if (/^(DC|DD|K)$/.test(l)) return 'warn';
    if (/^(FD|FF|F|DZ|YZ|D)$/.test(l)) return 'bad';
    return '';
  }

  function statusTone(s) {
    if (/kald|başarısız/i.test(s)) return 'bad';
    if (/koşul/i.test(s)) return 'warn';
    if (/geçti|başarılı/i.test(s)) return 'good';
    return '';
  }

  function actionButton(label, target, cls) {
    const b = el('button', 'obsx-btn' + (cls ? ' ' + cls : ''), label);
    b.type = 'button';
    b.addEventListener('click', () => target.click());
    return b;
  }

  function renderExam(ex) {
    const li = el('li', 'obsx-exam');
    li.append(el('span', 'obsx-exam-name', ex.name));
    li.append(el('span', 'obsx-exam-score', empty(ex.score) ? '–' : ex.score));

    const s = num(ex.score);
    const c = num(ex.classAvg);
    const cls = el('span', 'obsx-exam-class');
    if (s == null) {
      cls.append(el('span', 'obsx-muted', 'Açıklanmadı'));
    } else if (c != null) {
      cls.append(el('span', 'obsx-muted', 'sınıf '), document.createTextNode(c.toFixed(1)));
      const d = Math.round((s - c) * 10) / 10;
      if (d !== 0) cls.append(el('span', 'obsx-diff ' + (d > 0 ? 'up' : 'down'), (d > 0 ? '+' : '−') + Math.abs(d).toFixed(1)));
    }
    li.append(cls);
    li.append(el('span', 'obsx-exam-date', empty(ex.date) ? '' : ex.date));
    const act = el('span', 'obsx-exam-act');
    if (ex.detail) act.append(actionButton('Detay', ex.detail, 'obsx-btn-ghost'));
    li.append(act);
    return li;
  }

  function renderCourse(c) {
    const sec = el('section', 'obsx-course' + (c.exams.length ? '' : ' is-empty'));
    const head = el('div', 'obsx-head');

    const title = el('div', 'obsx-title');
    title.append(el('span', 'obsx-code', c.code), el('span', 'obsx-name', c.name));
    head.append(title);

    const meta = el('div', 'obsx-meta');
    if (!empty(c.avg)) {
      const avg = el('span', 'obsx-avg');
      avg.append(el('span', 'obsx-muted', 'Ort '), document.createTextNode(c.avg));
      meta.append(avg);
    }
    if (!empty(c.letter)) meta.append(el('span', 'obsx-letter ' + letterTone(c.letter), c.letter));
    if (!empty(c.status)) meta.append(el('span', 'obsx-status ' + statusTone(c.status), c.status));
    if (!c.exams.length) meta.append(el('span', 'obsx-muted', 'Henüz not yok'));
    if (c.stats) meta.append(actionButton('İstatistik', c.stats, 'obsx-btn-ghost'));
    head.append(meta);
    sec.append(head);

    if (c.exams.length) {
      const ul = el('ul', 'obsx-exams');
      c.exams.forEach((ex) => ul.append(renderExam(ex)));
      sec.append(ul);
    }
    return sec;
  }

  function renderBar(select, off, root) {
    const bar = el('div', 'obsx-bar');
    if (select && !off) {
      const mine = el('select', 'obsx-select');
      for (const o of select.options) {
        const opt = el('option', null, o.textContent);
        opt.value = o.value;
        opt.selected = o.selected;
        mine.append(opt);
      }
      // Asıl select'in inline onchange'i __doPostBack çağırır; change olayını ona aktarmak yeterli.
      mine.addEventListener('change', () => {
        root.classList.add('is-loading');
        select.value = mine.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
      bar.append(mine);
    }
    const toggle = el('button', 'obsx-btn obsx-toggle', off ? 'Sade görünüm' : 'Orijinal görünüm');
    toggle.type = 'button';
    toggle.addEventListener('click', () => {
      writeOff(!off);
      sync(true);
    });
    bar.append(toggle);
    return bar;
  }

  function sync(force) {
    const panel = document.getElementById('UpdatePanel1');
    const cards = [...document.querySelectorAll('div.ex-gc')];
    let root = document.getElementById(ROOT_ID);
    if (!panel || !cards.length) {
      root?.remove();
      document.documentElement.classList.remove('obsx-on');
      return;
    }

    const off = readOff();
    const select = document.getElementById('cmbDonemler');
    const courses = cards.map(parseCard);
    const key = JSON.stringify([off, select?.value, courses.map(({ stats, exams, ...c }) => [c, exams.map(({ detail, ...e }) => e)])]);
    if (!force && root && root.dataset.key === key) return;

    const fresh = el('div');
    fresh.id = ROOT_ID;
    fresh.dataset.key = key;
    fresh.append(renderBar(select, off, fresh));
    if (!off) {
      const list = el('div', 'obsx-list');
      courses.forEach((c) => list.append(renderCourse(c)));
      fresh.append(list);
    }

    // Kök UpdatePanel1 dışında durur; postback paneli yenilediğinde kaybolmaz.
    if (root) root.replaceWith(fresh);
    else panel.parentNode.insertBefore(fresh, panel);
    document.documentElement.classList.toggle('obsx-on', !off);
  }

  let timer = 0;
  new MutationObserver((muts) => {
    if (muts.every((m) => document.getElementById(ROOT_ID)?.contains(m.target))) return;
    clearTimeout(timer);
    timer = setTimeout(() => sync(false), 50);
  }).observe(document.body, { childList: true, subtree: true });

  sync(false);
})();
