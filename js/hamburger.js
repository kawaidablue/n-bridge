(function () {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('globalNav');
  if (!hamburger || !nav) return;

  function setOpen(open) {
    hamburger.classList.toggle('is-open', open);
    nav.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger.addEventListener('click', function () {
    const isOpen = hamburger.classList.contains('is-open');
    setOpen(!isOpen);
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setOpen(false);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && hamburger.classList.contains('is-open')) {
      setOpen(false);
    }
  });

  const desktopMQ = window.matchMedia('(min-width: 721px)');
  desktopMQ.addEventListener('change', function (e) {
    if (e.matches && hamburger.classList.contains('is-open')) {
      setOpen(false);
    }
  });
})();
