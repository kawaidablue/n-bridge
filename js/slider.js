$(function () {
  $('#worksSlider').slick({
    autoplay: true,
    autoplaySpeed: 0,
    speed: 6000,
    cssEase: 'linear',
    arrows: false,
    dots: false,
    infinite: true,
    pauseOnHover: false,
    pauseOnFocus: false,
    swipe: false,
    slidesToShow: 7,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
        },
      },
    ],
  });
});
