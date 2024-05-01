import React, { useEffect, useRef } from "react";
import Slider from "./Slider";
import CustomNavigation from "./CustomNavigation";
import useGlobalStore from "../../../Store/Store";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";
import { motion } from "framer-motion";

const SliderWrapper = ({index, portfolioImages,open, swiperRef }) => {
  const { setImageNumber, setTotalNumber } = useGlobalStore();

  useEffect(() => {
    setImageNumber(swiperRef.current.swiper.realIndex + 1);
    setTotalNumber(swiperRef.current.swiper.slides.length);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full relative "
    >
      <CustomNavigation
        onClickPrev={() => handlePrev(swiperRef, setImageNumber)}
        onClickNext={() => handleNext(swiperRef, setImageNumber)}
      />
      <Slider index={index} open={open} images={portfolioImages} swiperRef={swiperRef} />
    </motion.div>
  );
};

export default SliderWrapper;
