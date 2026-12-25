/* عدّاد الدخول والتفاعل: أرقام بس، من غير أي بيانات شخصية.
   ?src=ad = جاي من الإعلان، ?src=share = من مشاركة صاحبه، ?src=test = تجربة، غير كده = other. النتايج في stats/ */
{
  const API = 'https://abacus.jasoncameron.dev/hit/rova-opening-2026/';
  const box = kind => { const spare = {}; return {
    get(k) { try { return window[kind].getItem(k) } catch { return spare[k] ?? null } },
    set(k, v) { spare[k] = v; try { window[kind].setItem(k, v) } catch { } },
    del(k) { delete spare[k]; try { window[kind].removeItem(k) } catch { } }
  } };
  const device = box('localStorage'), visit = box('sessionStorage');
  const url = new URL(location.href), asked = url.searchParams.get('src');
  if (['ad', 'share', 'test'].includes(asked)) visit.set('rovaSrc', asked);
  const src = visit.get('rovaSrc') || 'other';
  /* نشيل العلامة من العنوان عشان لو حد بعت اللينك لصاحبه ما يتحسبش إعلان */
  if (asked) { url.searchParams.delete('src'); history.replaceState(history.state, '', url) }

  /* الجهاز اللي بيفتح صفحة النتايج هو صاحب المحل، فمش بيتحسب */
  const owner = device.get('rovaOwner') && src !== 'test';
  function once(store, name) {
    const mark = `rova:${src}:${name}`;
    if (owner || store.get(mark)) return false;
    store.set(mark, '1');
    fetch(API + src + '-' + name, { keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then(r => { if (!r.ok) store.del(mark) }, () => store.del(mark));
    return true;
  }

  once(visit, 'visits');
  if (once(device, 'people')) {
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    once(device, 'day-' + day);
  }
  const kinds = [['#tag-send', 'gift'], ['[data-wa]', 'wa'], ['[data-map]', 'map'], ['[data-tel]', 'tel'], ['[data-calendar]', 'cal'], ['[data-ig]', 'ig'], ['[data-fb]', 'fb'], ['[data-heart]', 'heart'], ['[data-share]', 'share']];
  addEventListener('click', e => {
    const hit = e.target.closest?.('a,button');
    if (!hit) return;
    once(device, 'act');
    const kind = kinds.find(([s]) => hit.matches(s));
    if (kind) once(device, kind[1]);
  }, true);
  for (const id of ['#tag-name', '#hello-name']) document.querySelector(id)?.addEventListener('input', () => once(device, 'act'));
  document.querySelector('#hello')?.addEventListener('submit', e => { if (e.target.querySelector('input').value.trim()) once(device, 'name') });

  /* القلب: مرة واحدة لكل موبايل، والرقم اللي بيظهر عدد حقيقي */
  const heart = document.querySelector('[data-heart]'), words = heart?.querySelector('span'), loved = src === 'test' ? 'rovaHeartTest' : 'rovaHeart';
  if (heart) {
    const thanks = n => { heart.setAttribute('aria-pressed', 'true'); words.textContent = n > 1 ? `شكرًا! إنت القلب رقم ${n}` : 'شكرًا على القلب!' };
    if (device.get(loved)) thanks(+device.get(loved));
    heart.addEventListener('click', async () => {
      if (device.get(loved)) return;
      device.set(loved, '1'); thanks(1);
      if (owner) return;
      try {
        const r = await fetch(API + (src === 'test' ? 'test-hearts' : 'hearts'), { credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (r.ok) { const n = (await r.json()).value; device.set(loved, String(n)); thanks(n) }
      } catch { }
    });
  }
}
