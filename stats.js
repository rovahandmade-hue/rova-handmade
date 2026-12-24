/* إحصائيات الزوار (Microsoft Clarity). مش بتشتغل غير لما clarity في settings.js يبقى فيه الكود. */
{
  const id = (window.ROVA.clarity || '').trim();
  if (/^[a-z0-9]{6,20}$/i.test(id)) {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments) };
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.clarity.ms/tag/' + id; document.head.append(s);

    /* كل دوسة باسمها، ومكانها في الصفحة. الاسم اللي الزائر بيكتبه مابيتبعتش. */
    const names = [['#tag-send', 'واتساب - هدية بالاسم'], ['[data-wa]', 'واتساب'], ['[data-map]', 'الخريطة'], ['[data-tel]', 'اتصال'],
      ['[data-ig]', 'إنستجرام'], ['[data-fb]', 'فيسبوك'], ['[data-calendar]', 'فكرني بالميعاد']];
    document.addEventListener('click', e => {
      const hit = names.find(([q]) => e.target.closest?.(q));
      if (hit) window.clarity('event', hit[1]);
    }, true);
    document.getElementById('stats-note').hidden = false;
  }
}
