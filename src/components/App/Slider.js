"use client";
import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { urlFor } from "../../../utils/UrlBuilder";

const Slider = ({ images, swiperRef }) => {
  return (
    <Swiper
      ref={swiperRef}
      effect={"fade"}
      className=""
      navigation={true}
      modules={[EffectFade, Navigation, Pagination]}
    >
      {images.map((image, index) => (
        <SwiperSlide className="!w-full !h-full" key={index}>
          <motion.img
            style={{ objectFit: "cover" }}
            className="h-[90svh] p-5 md:p-5 lg:h-screen lg:p-20 "
            src={urlFor(image).url()}
            alt={`Slide ${index + 1}`}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
