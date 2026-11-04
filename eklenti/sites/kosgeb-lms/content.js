(() => {
  const OFF_KEY = 'kc-off';

  // ---------- Repair ----------
  // Course content ships with unclosed <strong>/<b> tags; the parser then wraps every
  // following section (and the sidebar) inside them. Unwrapping inline elements that
  // contain block elements restores the real structure before we read it.
  const INLINE = 'strong, b, em, i, u, font';
  const BLOCK = 'div, li, ul, ol, section, aside, nav, header, footer, table, p, h1, h2, h3, h4, h5, h6, form, article';

  function repairMarkup() {
    let found;
    do {
      found = [...document.querySelectorAll(INLINE)].filter((el) => el.querySelector(BLOCK));
      found.reverse().forEach((el) => el.isConnected && el.replaceWith(...el.childNodes));
    } while (found.length);
  }

  // ---------- Read ----------
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  // "Bu gerçekleşmezse izin verilmez: X etkinliğini tamamlamalısınız." → "Önce: X"
  const restrictionText = (root) => {
    if (!root) return '';
    const full = root.querySelector('div.expanded-content') || root;
    const text = clean(full.textContent).replace(/^Bu gerçekleşmezse izin verilmez:\s*/i, '');
    const m = text.match(/^(.+?) etkinliğini tamamlamalısınız\.?$/i);
    return m ? `Önce: ${m[1]}` : text || 'Kilitli';
  };

  function labelHtml(li) {
    const src = li.querySelector('.activity-altcontent .no-overflow') || li.querySelector('.activity-altcontent');
    if (!src) return '';
    const box = src.cloneNode(true);
    box.querySelectorAll('.theme-boxcontent').forEach((b) => {
      const callout = document.createElement('div');
      callout.className = 'kc-callout';
      const content = b.querySelector('.theme-boxcontent-content') || b;
      callout.innerHTML = content.innerHTML;
      b.replaceWith(callout);
    });
    // A cloned video.js player is dead markup without its JS; swap in a native player.
    box.querySelectorAll('.mediaplugin').forEach((m) => {
      const sources = [...m.querySelectorAll('video source, video[src]')]
        .map((s) => s.getAttribute('src'))
        .filter(Boolean);
      if (!sources.length) return m.remove();
      const video = document.createElement('video');
      video.controls = true;
      video.preload = 'metadata';
      video.className = 'kc-video';
      sources.forEach((src) => video.append(Object.assign(document.createElement('source'), { src })));
      m.replaceWith(video);
    });
    box.querySelectorAll('.theme-boxes, .theme-box, font').forEach((el) => el.replaceWith(...el.childNodes));
    box.querySelectorAll('[style]').forEach((el) => el.removeAttribute('style'));
    box.querySelectorAll('i.fa, i[class*="pe-7s"]').forEach((el) => el.remove());
    box.querySelectorAll('p').forEach((p) => !clean(p.textContent) && !p.querySelector('img') && p.remove());
    return box.innerHTML;
  }

  function readActivity(li) {
    const type = ([...li.classList].find((c) => c.startsWith('modtype_')) || '').slice(8);
    if (type === 'label') return { kind: 'label', html: labelHtml(li) };

    const nameEl = li.querySelector('.instancename');
    let name = '';
    if (nameEl) {
      const n = nameEl.cloneNode(true);
      n.querySelectorAll('.accesshide').forEach((x) => x.remove());
      name = clean(n.textContent);
    }
    const btn = li.querySelector('.activity-information button');
    const desc = li.querySelector('.activity-description');
    return {
      kind: 'activity',
      type,
      name,
      href: li.querySelector('a.aalink')?.href || '',
      icon: li.querySelector('img.activityicon')?.src || '',
      state: !btn ? 'none' : btn.classList.contains('btn-success') ? 'done' : 'todo',
      locked: restrictionText(li.querySelector('.activity-availability.isrestricted')),
      // Authors use the description slot as a sub-heading for the items that follow.
      heading: desc ? clean(desc.textContent) : '',
    };
  }

  function readCourse() {
    const sections = [...document.querySelectorAll('#region-main li.section.course-section')].map((s) => {
      const items = [...s.querySelectorAll('li.activity')].map(readActivity);
      const tracked = items.filter((i) => i.kind === 'activity' && i.state !== 'none');
      return {
        id: s.id,
        num: Number(s.id.replace(/\D/g, '')),
        name: clean(s.querySelector('.sectionname')?.textContent),
        locked: restrictionText(s.querySelector('.section_availability .isrestricted')),
        items,
        total: tracked.length,
        done: tracked.filter((i) => i.state === 'done').length,
      };
    });

    const menu = [];
    const seen = new Set();
    document.querySelectorAll('.theme-loginform-inner a[href]').forEach((a) => {
      const text = clean(a.textContent);
      if (text.length <= 3 || seen.has(a.href)) return;
      seen.add(a.href);
      menu.push({ text, href: a.href });
    });
    const initials = clean(document.querySelector('.theme-loginform-inner a')?.textContent) || '';
    const userName = menu.length && menu[0].text.endsWith(initials) ? menu[0].text.slice(0, -initials.length).trim() : '';

    return {
      title: clean(document.querySelector('.theme-cbanner h1')?.textContent) || document.title,
      crumbs: [...document.querySelectorAll('#page-header .breadcrumb a')].map((a) => ({ text: clean(a.textContent), href: a.href })),
      logo: document.querySelector('.main-logo img')?.src || '',
      home: document.querySelector('.main-logo a')?.href || '/',
      initials: initials.length <= 3 ? initials : '',
      userName,
      menu: menu.filter((m) => m.text !== userName && !m.text.startsWith(userName || '\u0000')),
      sections,
    };
  }

  // ---------- Render ----------
  const ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };
  const TYPE_LABEL = {
    hvp: 'Video',
    resource: 'Dosya',
    page: 'Sayfa',
    quiz: 'Sınav',
    forum: 'Forum',
    tincanlaunch: 'e-Ders',
    url: 'Bağlantı',
    assign: 'Ödev',
    book: 'Kitap',
    scorm: 'e-Ders',
  };

  function h(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of [].concat(children)) if (c) el.append(c);
    return el;
  }

  function sectionStatus(s) {
    if (s.locked) return 'locked';
    if (!s.total) return 'neutral';
    return s.done === s.total ? 'done' : 'progress';
  }

  function statusDot(status) {
    const html = status === 'done' ? ICON.check : status === 'locked' ? ICON.lock : '';
    return h('span', { class: `kc-dot kc-dot--${status}`, html });
  }

  function activityRow(a) {
    const locked = !!a.locked;
    const chip =
      locked ? h('span', { class: 'kc-chip kc-chip--locked', html: ICON.lock + '<span>Kilitli</span>' })
      : a.state === 'done' ? h('span', { class: 'kc-chip kc-chip--done', html: ICON.check + '<span>Tamamlandı</span>' })
      : a.state === 'todo' ? h('span', { class: 'kc-chip kc-chip--todo', text: 'Yapılacak' })
      : null;

    const body = h('div', { class: 'kc-act-body' }, [
      h('div', { class: 'kc-act-name', text: a.name }),
      h('div', { class: 'kc-act-meta', text: locked ? a.locked : TYPE_LABEL[a.type] || 'Etkinlik' }),
    ]);
    const icon = h('span', { class: `kc-act-icon kc-type-${a.type}` }, a.icon ? h('img', { src: a.icon, alt: '' }) : null);
    const tag = a.href && !locked ? 'a' : 'div';
    return h(tag, { class: `kc-act${locked ? ' is-locked' : ''}${a.state === 'done' ? ' is-done' : ''}`, href: tag === 'a' ? a.href : null }, [icon, body, chip]);
  }

  function labelBlock(html) {
    const inner = h('div', { class: 'kc-note-inner', html });
    const wrap = h('div', { class: 'kc-note' }, inner);
    // Long instruction texts collapse to a few lines; callouts always show in full.
    if (!inner.querySelector('.kc-callout, video, img, iframe') && inner.textContent.length > 420) {
      wrap.classList.add('is-clamped');
      wrap.append(
        h('button', {
          class: 'kc-more',
          type: 'button',
          text: 'Devamını oku',
          onclick: (e) => {
            const open = wrap.classList.toggle('is-clamped');
            e.currentTarget.textContent = open ? 'Devamını oku' : 'Daha az göster';
          },
        })
      );
    }
    return wrap;
  }

  function sectionCard(s, isCurrent) {
    const status = sectionStatus(s);
    const count = s.items.filter((i) => i.kind === 'activity').length;
    const meta =
      status === 'locked' ? s.locked
      : !s.items.length ? 'Henüz içerik yok'
      : status === 'neutral' ? (count ? `${count} içerik` : 'Bilgilendirme')
      : `${s.done}/${s.total} tamamlandı`;

    // Locked or empty sections have nothing to expand; the header says it all.
    if (status === 'locked' || !s.items.length) {
      return h('section', { class: `kc-sec kc-sec--${status}`, id: `kc-${s.id}` }, [
        h('div', { class: 'kc-sec-head' }, [
          statusDot(status),
          h('span', { class: 'kc-sec-title' }, [
            h('span', { class: 'kc-sec-name', text: s.name }),
            h('span', { class: 'kc-sec-meta', text: meta }),
          ]),
        ]),
      ]);
    }

    const body = h('div', { class: 'kc-sec-body' });
    for (const item of s.items) {
      if (item.kind === 'label') {
        if (item.html) body.append(labelBlock(item.html));
        continue;
      }
      body.append(activityRow(item));
      if (item.heading) body.append(h('div', { class: 'kc-subhead', text: item.heading }));
    }

    const startOpen = isCurrent || status !== 'done';
    const card = h('section', { class: `kc-sec kc-sec--${status}${startOpen ? ' is-open' : ''}`, id: `kc-${s.id}` });
    const head = h(
      'button',
      {
        class: 'kc-sec-head',
        type: 'button',
        'aria-expanded': String(startOpen),
        onclick: () => {
          const open = card.classList.toggle('is-open');
          head.setAttribute('aria-expanded', String(open));
        },
      },
      [
        statusDot(status),
        h('span', { class: 'kc-sec-title' }, [
          h('span', { class: 'kc-sec-name', text: s.name }),
          h('span', { class: 'kc-sec-meta', text: meta }),
        ]),
        isCurrent ? h('span', { class: 'kc-badge', text: 'Şu an buradasın' }) : null,
        h('span', { class: 'kc-sec-chevron', html: ICON.chevron }),
      ]
    );
    card.append(head, body);
    return card;
  }

  function progressRing(pct) {
    const r = 26;
    const c = 2 * Math.PI * r;
    return h('div', {
      class: 'kc-ring',
      html:
        `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="${r}" class="kc-ring-track"/>` +
        `<circle cx="32" cy="32" r="${r}" class="kc-ring-bar" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/></svg>` +
        `<span>%${pct}</span>`,
    });
  }

  function render(course) {
    const open = course.sections.filter((s) => !s.locked);
    const done = open.reduce((n, s) => n + s.done, 0);
    const total = open.reduce((n, s) => n + s.total, 0);
    const pct = total ? Math.round((done / total) * 100) : 0;
    const lockedCount = course.sections.length - open.length;

    let next = null;
    let current = null;
    for (const s of open) {
      const a = s.items.find((i) => i.kind === 'activity' && i.state === 'todo' && !i.locked && i.href);
      if (a) { next = a; current = s; break; }
    }

    // Top bar
    const menuList = h('div', { class: 'kc-menu', hidden: true }, [
      course.userName ? h('div', { class: 'kc-menu-name', text: course.userName }) : null,
      ...course.menu.map((m) => h('a', { href: m.href, text: m.text })),
    ]);
    const userBtn = h(
      'button',
      {
        class: 'kc-user',
        type: 'button',
        'aria-label': 'Hesap menüsü',
        onclick: (e) => {
          e.stopPropagation();
          menuList.hidden = !menuList.hidden;
        },
      },
      h('span', { text: course.initials || '•' })
    );
    document.addEventListener('click', () => (menuList.hidden = true));

    const topbar = h('header', { class: 'kc-top' }, [
      h('div', { class: 'kc-wrap kc-top-inner' }, [
        h('a', { class: 'kc-logo', href: course.home }, course.logo ? h('img', { src: course.logo, alt: 'KOSGEB' }) : 'KOSGEB'),
        h('nav', { class: 'kc-top-nav' }, [
          h('a', { href: '/my/courses.php', text: 'Eğitimlerim' }),
          h('button', { class: 'kc-link', type: 'button', text: 'Klasik görünüm', onclick: () => setOff(true) }),
          h('div', { class: 'kc-user-wrap' }, [userBtn, menuList]),
        ]),
      ]),
    ]);

    // Hero
    const crumbs = h(
      'nav',
      { class: 'kc-crumbs' },
      course.crumbs.slice(0, -1).flatMap((c, i) => [i ? h('span', { text: '/' }) : null, h('a', { href: c.href, text: c.text })])
    );
    const stats = h('div', { class: 'kc-stats' }, [
      progressRing(pct),
      h('div', {}, [
        h('div', { class: 'kc-stats-main', text: `${done} / ${total} etkinlik tamamlandı` }),
        h('div', { class: 'kc-stats-sub', text: lockedCount ? `${open.length} bölüm açık · ${lockedCount} bölüm kilitli` : `${open.length} bölüm` }),
      ]),
    ]);
    const cta = next
      ? h('a', { class: 'kc-cta', href: next.href }, [
          h('span', {}, [h('small', { text: 'Kaldığın yerden devam et' }), h('strong', { text: next.name })]),
          h('span', { class: 'kc-cta-icon', html: ICON.arrow }),
        ])
      : null;
    const hero = h('div', { class: 'kc-hero' }, [
      crumbs,
      h('h1', { text: course.title }),
      h('div', { class: 'kc-hero-row' }, [stats, cta]),
    ]);

    // Sidebar
    const navLinks = course.sections.map((s) => {
      const status = sectionStatus(s);
      return h(
        'a',
        {
          class: `kc-nav-item kc-nav--${status}${s === current ? ' is-current' : ''}`,
          href: `#kc-${s.id}`,
          'data-target': `kc-${s.id}`,
          onclick: (e) => {
            e.preventDefault();
            const card = document.getElementById(`kc-${s.id}`);
            const head = card.querySelector('button.kc-sec-head');
            if (head) {
              card.classList.add('is-open');
              head.setAttribute('aria-expanded', 'true');
            }
            card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          },
        },
        [statusDot(status), h('span', { text: s.name })]
      );
    });
    const sidebar = h('aside', { class: 'kc-side' }, [h('div', { class: 'kc-side-title', text: 'Bölümler' }), ...navLinks]);

    const main = h('main', { class: 'kc-main' }, course.sections.map((s) => sectionCard(s, s === current)));

    const app = h('div', { id: 'kc-app' }, [
      topbar,
      h('div', { class: 'kc-wrap' }, [hero, h('div', { class: 'kc-layout' }, [sidebar, main])]),
    ]);
    document.body.prepend(app);

    // Highlight the section in view.
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.target === en.target.id));
        }
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    main.querySelectorAll('.kc-sec').forEach((sec) => io.observe(sec));
  }

  // ---------- Switch ----------
  const restore = h('button', { id: 'kc-restore', type: 'button', text: 'Yeni görünüme geç', onclick: () => setOff(false) });

  function setOff(off) {
    try { off ? localStorage.setItem(OFF_KEY, '1') : localStorage.removeItem(OFF_KEY); } catch {}
    document.documentElement.classList.toggle('kc-on', !off);
    window.scrollTo(0, 0);
  }

  repairMarkup();
  const course = readCourse();
  // Moodle serves notices ("Bu kurs şu anda öğrencilere açık değil") on the same URL; leave those untouched.
  if (!course.sections.length) return;
  render(course);
  document.body.append(restore);
  let off = false;
  try { off = localStorage.getItem(OFF_KEY) === '1'; } catch {}
  document.documentElement.classList.toggle('kc-on', !off);
})();
