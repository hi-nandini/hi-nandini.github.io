(function () {
  var root = document.documentElement;

  // ---- day / night paper ----
  var btn = document.getElementById('theme');
  function current() {
    var t = root.getAttribute('data-theme');
    return t === 'dark' ? 'dark' : 'light';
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

  // ---- every card is up from the start ----
  document.querySelectorAll('.fold-in').forEach(function (c) { c.classList.add('is-up'); });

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
