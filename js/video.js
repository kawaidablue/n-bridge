(function () {
  const videos = document.querySelectorAll('video[data-replay-delay]');
  videos.forEach(function (video) {
    const delay = parseInt(video.getAttribute('data-replay-delay'), 10) || 2000;

    video.addEventListener('ended', function () {
      setTimeout(function () {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {});
        }
      }, delay);
    });
  });
})();
