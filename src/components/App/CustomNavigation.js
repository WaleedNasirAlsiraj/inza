"use client";
import React, { useEffect, useState } from "react";
import ArrowLeftImage from "../../../public/assets/left-arrow.png";
import ArrowRightImage from "../../../public/assets/right-arrow.png";
import useGlobalStore from "../../../Store/Store";

const CustomNavigation = ({ onClickPrev, onClickNext, swiperRef, grid }) => {
  const { imageNumber, totalNumber } = useGlobalStore();
  const [width, setWidth] = useState();

  useEffect(() => {
    let index = swiperRef.current.swiper.realIndex;
    if (swiperRef) {
      let width =
        swiperRef?.current?.children[0]?.children[index]?.children[0]
          ?.children[1]?.width;
      setWidth(width);
    }
  }, []);

  return (
    <div className="absolute flex flex-row justify-between  w-full top-0 z-40 pointer-events-none">
      <div
        onClick={onClickPrev}
        className={` h-[100vh]  left pointer-events-auto`}
        style={{
          cursor:
            imageNumber === 1 ? "" : `url(${ArrowLeftImage.src}) 2 2, auto`,
          width: `${width / 2 }px`,
        }}
      ></div>

      <div
        onClick={onClickNext}
        className="  right   pointer-events-auto"
        style={{
          cursor: `url(${ArrowRightImage.src}) 2 2, auto`,
          width:
            imageNumber === totalNumber
              ? ""
              : `${
                  !grid ? swiperRef.current.swiper.width - width / 2 : width / 2
                }px`,
        }}
      ></div>
    </div>
  );
};

export default CustomNavigation;
