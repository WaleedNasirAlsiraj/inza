"use client";
import React, { useEffect, useState } from "react";
import ArrowLeftImage from "../../../public/assets/left-arrow.png";
import ArrowRightImage from "../../../public/assets/right-arrow.png";
import useGlobalStore from "../../../Store/Store";

const CustomNavigation = ({
  onClickPrev,
  onClickNext,
  swiperRef,
  grid
}) => {
  const [imageWidth, setImageWidth] = useState();
  const [sliderWidth, setSliderWidth] = useState();

  useEffect(() => {
    let index = swiperRef.current.swiper.realIndex;

    const childElement =
      swiperRef.current.children[0].children[index]?.children[0];

    if (childElement) {
      const calculatedImageWidth = childElement.children[1]?.width;

      if (calculatedImageWidth) {

        setImageWidth(calculatedImageWidth);
        setSliderWidth(swiperRef.current.swiper.width);

      } else {
      }
    } else {
    } 
  });

  useEffect(() => {
  }, [imageWidth, sliderWidth]);

  return (
    <div className="absolute  flex flex-row justify-between w-full top-0 z-40 pointer-events-none">
      <div
        onClick={onClickPrev}
        className="h-[100vh] bg-red-500/40 absolute left-0 pointer-events-auto"
        style={{
          cursor: `url(${ArrowLeftImage.src}) 2 2, auto`,
          width: `${imageWidth / 2}px`,
        }}
      ></div>

      <div
        onClick={onClickNext}
        className="right bg-green-500/40  absolute right-0 top-0 pointer-events-auto"
        style={{
          cursor: `url(${ArrowRightImage.src}) 2 2, auto`,
          width: !grid
            ? `${sliderWidth - imageWidth / 2}px`
            : `${imageWidth / 2}px`,
        }}
      ></div>
    </div>
  );
};

export default CustomNavigation;
