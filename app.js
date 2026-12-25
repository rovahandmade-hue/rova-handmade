{
  const S = window.ROVA, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* بيانات التواصل من settings.js */
  const intl = '2' + S.phone.replace(/\D/g, '');
  const wa = text => 'https://wa.me/' + intl + (text ? '?text=' + encodeURIComponent(text) : '');
  $$('[data-wa]').forEach(a => a.href = wa('أهلًا روفا، حابب أعرف أكتر.'));
  $$('[data-map]').forEach(a => a.href = S.map);
  $$('[data-tel]').forEach(a => a.href = 'tel:+' + intl);
  $$('[data-phone]').forEach(e => e.textContent = S.phone);
  for (const [k, url] of [['ig', S.instagram], ['fb', S.facebook]]) $$(`[data-${k}]`).forEach(a => { a.hidden = !url; if (url) a.href = url });

  /* العد التنازلي بتوقيت القاهرة */
  const at = t => new Date(`${S.openingDate}T${t}:00+02:00`);
  const target = at(S.openingTime || '00:00'), dayEnd = +at('00:00') + 864e5;
  const say = o => new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', ...o }).format(target);
  $$('[data-weekday]').forEach(e => e.textContent = say({ weekday: 'long' }));
  $('[data-date]').textContent = say({ day: 'numeric', month: 'long', year: 'numeric' });
  if (S.openingTime) $('[data-time]').textContent = 'الساعة ' + say({ hour: 'numeric', minute: '2-digit' });
  const stamp = d => d.toISOString().replace(/[-:]|\.\d+/g, ''), plain = ms => new Date(ms + 72e5).toISOString().slice(0, 10).replace(/-/g, '');
  $('[data-calendar]').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: 'الافتتاح الكبير: ROVA Handmade', details: 'موقعنا على الخريطة: ' + S.map + '\nواتساب: ' + S.phone,
    dates: S.openingTime ? stamp(target) + '/' + stamp(new Date(+target + 72e5)) : plain(+target) + '/' + plain(+target + 864e5)
  });
  const cells = Object.fromEntries($$('[data-c]').map(e => [e.dataset.c, e])), count = $('.count');
  function write(box, text) {
    while (box.children.length > text.length) box.firstChild.remove();
    while (box.children.length < text.length) { const d = document.createElement('span'); d.className = 'digit'; d.append(document.createElement('b')); box.append(d) }
    [...text].forEach((ch, n) => {
      const d = box.children[n], now = $('b', d), was = now.textContent;
      if (was === ch) return;
      now.textContent = ch;
      if (!was || calm) return;
      $('i', d)?.remove();
      const old = document.createElement('i'); old.textContent = was; d.append(old);
      d.classList.remove('turn'); void d.offsetWidth; d.classList.add('turn');
    });
  }
  let clock;
  function tick() {
    const left = target - Date.now();
    if (left <= 0) {
      clearInterval(clock); count.hidden = true;
      const today = Date.now() < dayEnd;
      $('[data-opening-title]').textContent = today ? 'النهارده الافتتاح الكبير!' : 'روفا فتحت أبوابها.';
      $('[data-opening-line]').textContent = 'مستنيينكم تكتشفوا عالم روفا.';
      $('[data-end-line]').textContent = today ? 'النهارده!' : 'أهلاً بيكم.';
      $('[data-calendar]').hidden = true; $('[data-calendar]').style.display = 'none';
      if (!today) $('.date').hidden = true, $('.date').style.display = 'none';
      return;
    }
    const s = Math.floor(left / 1000), two = n => String(n).padStart(2, '0'), d = Math.floor(s / 86400);
    write(cells.d, String(d)); $('.days').style.display = d ? '' : 'none'; write(cells.h, two(Math.floor(s / 3600) % 24)); write(cells.m, two(Math.floor(s / 60) % 60)); write(cells.s, two(s % 60));
    $('[data-days-label]').textContent = d >= 3 && d <= 10 ? 'أيام' : 'يوم';
  }
  clock = setInterval(tick, 1000); tick();

  /* أغصان مرسومة */
  $$('[data-branch]').forEach(box => {
    const n = +box.dataset.branch, stem = t => [60 + 26 * Math.sin(t * 2.6), 300 - 285 * t];
    let leaves = '';
    for (let i = 0; i < n; i++) for (const side of [-1, 1]) {
      const t = .12 + .84 * (i + (side > 0 ? .45 : 0)) / n, [x, y] = stem(t), len = 58 * (1 - t * .5), a = side * (52 - 20 * t) + 12 * Math.cos(t * 2.6);
      leaves += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><g class="leaf" style="--i:${i * 2 + (side > 0)}"><path d="M0 0C${len * .3} ${-len * .3} ${len * .24} ${-len * .75} 0 ${-len}C${-len * .24} ${-len * .75} ${-len * .3} ${-len * .3} 0 0" fill="currentColor"/><path d="M0 0C${len * .3} ${-len * .3} ${len * .24} ${-len * .75} 0 ${-len}Z" fill="#fff" opacity=".17"/></g></g>`;
    }
    const line = Array.from({ length: 21 }, (_, k) => stem(k / 20).map(v => v.toFixed(1)).join(' ')).join('L');
    box.innerHTML = `<svg viewBox="0 0 150 300" aria-hidden="true"><path class="stem" pathLength="1" d="M${line}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>${leaves}</svg>`;
  });
  if (!calm) for (const [r, wait] of [['14%', 0], ['82%', -5], ['58%', -9]]) { const l = document.createElement('span'); l.className = 'drop'; l.style.cssText = `right:${r};animation-delay:${wait}s`; $('.open').append(l) }

  /* ظهور العناوين والصور */
  $$('[data-words]').forEach(h => { const words = h.textContent.trim().split(/\s+/); h.replaceChildren(...words.flatMap((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i); s.textContent = w; return i ? [' ', s] : [s] })) });
  $$('.things').forEach(u => [...u.children].forEach((li, i) => li.style.setProperty('--i', i)));
  $$('.when,.rest,.date,.open .btn,header p,#tag-form label,#tag-form input,#tag-form .btn,.door,.call,.meet,.end .logo,.social').forEach(e => e.dataset.rise = '');
  $('.door.map').style.setProperty('--i', 1);
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); seen.unobserve(e.target) } }), { threshold: 0, rootMargin: '0px 0px -9% 0px' });
  $$('[data-words],[data-pic],[data-rise],.things,.count,.branch').forEach(e => seen.observe(e));

  /* الجمل اللي بتتملي حبر، والفيونكة اللي بتتربط، مع التمرير */
  const ink = $$('[data-ink]').map(p => { const s = document.createElement('span'); s.textContent = p.textContent; p.replaceChildren(s); return s });
  const tie = $('#tie'), live = new Set(), dock = $('.dock');
  let asked = false;
  const clamp = v => Math.min(1, Math.max(0, v));
  function frame() {
    asked = false;
    const h = innerHeight, end = document.documentElement.scrollHeight - h - scrollY;
    for (const e of live) {
      const r = e.getBoundingClientRect();
      if (e === tie) { const p = Math.max(clamp((h - r.top - r.height * .4) / (h * .55)), end < 60 ? 1 : 0); e.style.setProperty('--p', clamp(p * 1.3)); e.style.setProperty('--t', clamp((p - .7) / .3)) }
      else e.style.setProperty('--k', calm ? 1 : clamp((h * .92 - r.top) / (h * .5)));
    }
    dock.classList.toggle('on', scrollY > h * .7 && !reachSeen && !document.activeElement?.matches('input'));
  }
  const ask = () => { if (!asked) { asked = true; requestAnimationFrame(frame) } };
  let reachSeen = false;
  const near = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? live.add(e.target) : live.delete(e.target)); ask() }, { rootMargin: '10% 0px' });
  [...ink, tie].forEach(e => near.observe(e));
  const contact = new Set();
  const contactWatch = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? contact.add(e.target) : contact.delete(e.target)); reachSeen = contact.size > 0; ask() });
  $$('.doors,.join,.end').forEach(e => contactWatch.observe(e));
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();

  /* الاسم على البطاقة */
  const input = $('#tag-name'), written = $('#written'), send = $('#tag-send');
  function pen(name) {
    const s = document.createElement('span'); s.textContent = name; written.replaceChildren(s);
    s.style.setProperty('--fit', Math.min(29, 150 / Math.max(4, name.length)) + 'cqw');
  }
  function named() {
    const name = input.value.trim(); pen(name || 'نور');
    send.href = wa(name ? `أهلًا روفا، حابب أسأل عن هدية باسم «${name}».` : 'أهلًا روفا، حابب أسأل عن هدية بالاسم.');
    $('span', send).textContent = name ? `اسأل عن هدية باسم ${name}` : 'اسأل عن هدية بالاسم';
  }
  input.oninput = named; input.onfocus = input.onblur = ask; $('#tag-form').onsubmit = e => { e.preventDefault(); input.blur() };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); setTimeout(named, 700) } }, { threshold: .4 }).observe($('.tag-pic'));

  /* ترابيزة الخامات: الكاميرا بتقرب من اللي تختاره */
  const table = $('.table'), cam = $('.cam');
  $$('button', table).forEach(b => {
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      const on = !b.classList.contains('on');
      $$('button', table).forEach(o => { o.classList.toggle('on', on && o === b); o.setAttribute('aria-pressed', String(on && o === b)) });
      table.classList.toggle('near', on);
      const x = parseFloat(b.style.getPropertyValue('--x')), y = parseFloat(b.style.getPropertyValue('--y')), z = 1.9;
      const move = v => Math.min(0, Math.max(100 - 100 * z, 50 - v * z));
      cam.style.transform = on ? `translate(${move(x)}%,${move(y)}%) scale(${z})` : '';
    };
  });
  cam.onclick = () => $('button.on', table)?.click();

  /* ترحيب بالاسم: الاسم بيفضل على الموبايل ده بس */
  $('#hello').onsubmit = e => {
    e.preventDefault();
    const box = $('#hello-name'), name = box.value.trim();
    if (!name) return box.focus();
    const now = Date.now(), when = now < +target ? `مستنيينك يوم ${say({ weekday: 'long' })}.` : now < dayEnd ? 'مستنيينك النهارده.' : 'نوّرت روفا.';
    $('#hello-out').textContent = `أهلاً يا ${name}! ${when}`;
    box.blur();
  };

  /* مشاركة الخبر */
  $('[data-share]').onclick = async () => {
    const link = new URL('?src=share', location.href.split(/[?#]/)[0]).href;
    const text = Date.now() < +target
      ? `افتتاح روفا هاند ميد يوم ${say({ weekday: 'long' })} ${say({ day: 'numeric', month: 'long' })}${S.openingTime ? ' الساعة ' + say({ hour: 'numeric', minute: '2-digit' }) : ''}. هدايا وخامات هاند ميد في بنها.`
      : 'روفا هاند ميد في بنها: هدايا وخامات هاند ميد في مكان واحد.';
    if (navigator.share) {
      try { return await navigator.share({ title: 'روفا هاند ميد', text, url: link }) } catch (e) { if (e.name === 'AbortError') return }
    }
    location.href = 'https://wa.me/?text=' + encodeURIComponent(text + '\n' + link);
  };
}
