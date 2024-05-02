"use client";
import React from "react";
import ArrowLeftImage from "../../../public/assets/left-arrow.png";
import ArrowRightImage from "../../../public/assets/right-arrow.png";
import useGlobalStore from "../../../Store/Store";

const CustomNavigation = ({ onClickPrev, onClickNext }) => {
  const { imageNumber, totalNumber } = useGlobalStore();

  console.log(imageNumber, totalNumber);

  return (
    <div className="absolute flex flex-row justify-between  w-full top-0 z-40 pointer-events-none">
      <div
        onClick={onClickPrev}
        className="w-3/12 h-[100vh]  left pointer-events-auto"
        style={{
          cursor:
            imageNumber !== 1 ? `url(${ArrowLeftImage.src}) 2 2, auto` : "",
        }}
      ></div>

      <div
        onClick={onClickNext}
        className="w-3/12 right  pointer-events-auto"
        style={{
          cursor:
            imageNumber !== totalNumber
              ? `url(${ArrowRightImage.src}) 2 2, auto`
              : "",
        }}
      ></div>
    </div>
  );
};

export default CustomNavigation;
