(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- theme ---------- */
  const root = document.documentElement;
  $$('.theme').forEach(btn => btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('subhasish-theme', next); } catch (e) {}
  }));

  /* ---------- mobile nav ---------- */
  const menu = $('.menu'), nav = $('.nav');
  if (menu && nav) {
    const set = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
    menu.addEventListener('click', () => set(!nav.classList.contains('open')));
    $$('a', nav).forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  /* ---------- reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => { el.style.setProperty('--d', (i % 4) * 0.07 + 's'); io.observe(el); });
  } else reveals.forEach(el => el.classList.add('in'));

  /* ---------- back to top + reading progress ---------- */
  const toTop = $('.to-top'), bar = $('.progress');
  const onScroll = () => {
    const y = window.scrollY;
    toTop && toTop.classList.toggle('show', y > 600);
    if (bar) {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, y / h * 100) : 0) + '%';
    }
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop && toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- publications: filter + search ---------- */
  const pubs = $$('.publication');
  if (pubs.length) {
    let type = 'all', q = '';
    const empty = $('.empty'), count = $('.count');
    const apply = () => {
      let n = 0;
      pubs.forEach(p => {
        const ok = (type === 'all' || p.dataset.type === type) && (!q || p.textContent.toLowerCase().includes(q));
        p.hidden = !ok; if (ok) n++;
      });
      empty && empty.classList.toggle('show', n === 0);
      count && (count.textContent = n + (n === 1 ? ' publication' : ' publications'));
    };
    $$('.filter').forEach(b => b.addEventListener('click', () => {
      $$('.filter').forEach(x => x.classList.toggle('active', x === b));
      type = b.dataset.filter; apply();
    }));
    const s = $('#pub-search');
    s && s.addEventListener('input', () => { q = s.value.trim().toLowerCase(); apply(); });
    apply();
  }

  /* ---------- blog list (reads assets/js/posts.js) ---------- */
  const fmt = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  const hue = c => { let h = 0; for (const ch of c) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const card = (p, base) => {
    const soon = p.status !== 'published';
    const tag = soon ? 'article' : 'a';
    const href = soon ? '' : ` href="${base.blog}${p.slug}.html"`;
    const cover = p.cover ? `<img src="${base.root}${p.cover}" alt="" loading="lazy">` : '';
    return `<${tag} class="post-card reveal${soon ? ' soon' : ''}"${href} data-cat="${p.category}">
      <div class="post-cover" style="--h:${hue(p.category)}">${cover}<b>${p.category}</b></div>
      <div class="post-body">
        <div class="post-meta">${soon ? '<span class="badge-soon">Coming soon</span>' : `<span>${fmt(p.date)}</span><span class="dot">●</span><span>${p.readTime || ''}</span>`}</div>
        <h3>${p.title}</h3><p>${p.excerpt}</p>
        ${soon ? '' : '<span class="more link-arrow">Read article <span>→</span></span>'}
      </div></${tag}>`;
  };
  $$('[data-blog-list]').forEach(box => {
    const posts = (window.POSTS || []).slice();
    const inBlog = box.dataset.base === 'blog';
    const base = inBlog ? { blog: '', root: '../' } : { blog: 'blog/', root: '' };
    const limit = +box.dataset.limit || posts.length;
    const draw = list => {
      box.innerHTML = list.slice(0, limit).map(p => card(p, base)).join('') || '<p class="empty show">No articles match your search yet.</p>';
      $$('.reveal', box).forEach(el => el.classList.add('in'));
    };
    draw(posts);
    const chips = $('#blog-cats'), search = $('#blog-search');
    if (chips) {
      const cats = ['All', ...new Set(posts.map(p => p.category))];
      chips.innerHTML = cats.map((c, i) => `<button class="chip${i ? '' : ' active'}" data-c="${c}">${c}</button>`).join('');
      let cat = 'All', q = '';
      const run = () => draw(posts.filter(p => (cat === 'All' || p.category === cat) && (!q || (p.title + p.excerpt + p.category).toLowerCase().includes(q))));
      chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; cat = b.dataset.c; $$('.chip', chips).forEach(x => x.classList.toggle('active', x === b)); run(); });
      search && search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); run(); });
    }
  });

  /* ---------- share: copy link ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); const t = b.textContent; b.textContent = 'Copied ✓'; setTimeout(() => b.textContent = t, 1800); } catch (e) {}
  }));

  /* ---------- contact form -> opens email client ---------- */
  const form = $('#contact-form');
  form && form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = encodeURIComponent(`[${d.get('topic')}] ${d.get('subject') || 'Message from your website'}`);
    const body = encodeURIComponent(`${d.get('message')}\n\n— ${d.get('name')}\n${d.get('email')}`);
    location.href = `mailto:subhasishdas06@gmail.com?subject=${subject}&body=${body}`;
  });

  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
