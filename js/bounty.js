(() => {
  const KEY = 'claimed';
  let claimed = [];
  try { claimed = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // mark posts already read
  document.querySelectorAll('.session[data-id]').forEach(row => {
    if (claimed.includes(row.dataset.id)) row.classList.add('is-claimed');
  });
  // stamp a post when its end stays on screen
  const end = document.querySelector('[data-claim]');
  if (!end) return;
  const id = end.dataset.claim;
  const stamp = () => {
    end.insertAdjacentHTML('beforebegin', '<div class="stamp-wrap"><p class="stamp" role="status">Case closed</p><button type="button" class="unmark">Mark as unread</button></div>');
    end.previousElementSibling.querySelector('.unmark').addEventListener('click', e => {
      claimed = claimed.filter(x => x !== id);
      try { localStorage.setItem(KEY, JSON.stringify(claimed)); } catch (err) {}
      e.target.closest('.stamp-wrap').remove();
    });
  };
  if (claimed.includes(id)) return stamp();
  let timer;
  const seen = new IntersectionObserver(([entry]) => {
    clearTimeout(timer);
    if (!entry.isIntersecting) return;
    timer = setTimeout(() => {
      seen.disconnect();
      claimed.push(id);
      try { localStorage.setItem(KEY, JSON.stringify(claimed)); } catch (e) {}
      stamp();
    }, Math.max(1000, 4000 - performance.now()));
  });
  seen.observe(end);
})();