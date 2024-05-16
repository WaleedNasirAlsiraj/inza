export const handlePrev = (swiperRef, setImageNumber) => {
  const swiper = swiperRef.current.swiper;

  if (swiper.realIndex === 0) {
    swiper.slideTo(swiper.slides.length - 1);
  } else {
    swiper.slidePrev();
  }

  setImageNumber(swiper.realIndex + 1);
  swiper.params.effect = "fade";
  swiper.update(); 
};


export const handleNext = (swiperRef, setImageNumber) => {
  const swiper = swiperRef.current.swiper;

  if (swiper.realIndex === swiper.slides.length - 1) {
    swiper.slideTo(0);
  } else {
    swiper.slideNext();
  }

  setImageNumber(swiper.realIndex + 1);
  swiper.params.effect = "fade";
  swiper.update();
};