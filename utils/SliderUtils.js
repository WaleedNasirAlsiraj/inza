export const handlePrev = (swiperRef, setImageNumber) => {
  swiperRef.current.swiper.slidePrev();
  setImageNumber(swiperRef.current.swiper.realIndex + 1);
  swiperRef.current.swiper.params.effect = "fade";
  swiperRef.current.swiper.update();
};

export const handleNext = (swiperRef, setImageNumber) => {
  swiperRef.current.swiper.slideNext();
  setImageNumber(swiperRef.current.swiper.realIndex + 1);
  swiperRef.current.swiper.params.effect = "fade";
  swiperRef.current.swiper.update();
};
