(function () {
  var root = document.documentElement;

  // ---- day / night paper ----
  var btn = document.getElementById('theme');
  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // ---- the shadow box folds up on load ----
  var dio = document.querySelector('.diorama');
  if ('IntersectionObserver' in window) {
    var dioIo = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { dio.classList.add('is-up'); dioIo.disconnect(); }
    }, { threshold: 0.2 });
    dioIo.observe(dio);
  } else { dio.classList.add('is-up'); }

  // ---- cards fold up from the page as they come into view ----
  var cards = document.querySelectorAll('.fold-in');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        // stagger siblings a little, like pieces rising one after another
        var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
        el.style.transitionDelay = Math.min(sibs, 6) * 0.07 + 's';
        el.classList.add('is-up');
        io.unobserve(el);
        setTimeout(function () { el.style.transitionDelay = ''; }, 1600);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add('is-up'); });
  }

  // ---- photo viewer ----
  var viewer = document.getElementById('viewer');
  var vImg = viewer.querySelector('img');
  var vCap = viewer.querySelector('.cap');
  var closeBtn = viewer.querySelector('.close');
  var lastFocus = null;
  function open(b) {
    var img = b.querySelector('img');
    lastFocus = b;
    vImg.src = b.getAttribute('data-full');
    vImg.alt = img.alt;
    vCap.textContent = b.querySelector('.cap').textContent;
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function close() {
    viewer.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.print button').forEach(function (b) {
    b.addEventListener('click', function () { open(b); });
  });
  closeBtn.addEventListener('click', close);
  viewer.addEventListener('click', function (e) { if (e.target === viewer) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !viewer.hidden) close(); });

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
