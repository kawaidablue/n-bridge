(function () {
  const buttons = document.querySelectorAll('.news-page-wrap__filter__btn');
  const items = document.querySelectorAll('.news-page-wrap__item');
  if (!buttons.length || !items.length) return;

  function applyFilter(filter) {
    let visibleIndex = 0;
    items.forEach(function (item) {
      const category = item.dataset.category;
      const show = filter === 'all' || category === filter;
      item.classList.toggle('is-hidden', !show);
      if (show) {
        item.classList.toggle('is-offset', visibleIndex % 2 === 1);
        visibleIndex++;
      } else {
        item.classList.remove('is-offset');
      }
    });
  }

  applyFilter('all');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      applyFilter(btn.dataset.filter);
    });
  });
})();
