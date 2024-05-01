"use client";
import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { urlFor } from "../../../utils/UrlBuilder";
import useGlobalStore from "../../../Store/Store";

const Slider = ({ index, images, open, swiperRef }) => {
  const { setImageNumber, setTotalNumber } = useGlobalStore();

  return (
    <Swiper
      ref={swiperRef}
      effect={"fade"}
      initialSlide={index || 0}
      onSlideChange={() => {
        setImageNumber(swiperRef.current.swiper.realIndex + 1);
        setTotalNumber(swiperRef.current.swiper.slides.length);
      }}
      className=""
      navigation={true}
      modules={[EffectFade, Navigation, Pagination]}
    >
      {images.map((image, index) => (
        <SwiperSlide
          className={` !w-full !h-full ${
            open ? "!flex !justify-center !items-center" : ""
          }`}
          key={index}
        >
          <motion.img
            style={{ objectFit: "cover" }}
            className="h-[80svh] p-2  md:p-2 lg:h-screen lg:p-7 "
            src={urlFor(image).url()}
            alt={`Slide ${index + 1}`}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
