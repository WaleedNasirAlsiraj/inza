"use client";

import React, { useEffect, useRef, useState } from "react";
import Siderbar from "../Sidebar/Siderbar";
import SliderWrapper from "../App/SliderWrapper";
import useGlobalStore from "../../../Store/Store";
import { AnimatePresence } from "framer-motion";
import GridImages from "../GridImages/GridImages";

const App = ({ portfolioImages, projectsName }) => {
  const swiperRef = useRef(null);

  const { slider } = useGlobalStore();

  return (
    <div className="h-[100svh] w-full overflow-hidden flex flex-col lg:flex-row xl:flex-row  lg:gap-5 ">
      <Siderbar swiperRef={swiperRef} projectsName={projectsName} />

      {slider && (
        <SliderWrapper
          swiperRef={swiperRef}
          portfolioImages={portfolioImages}
        />
      )}
      {!slider && (
        <div className="p-5 lg:p-10 ">
          <GridImages portfolioImages={portfolioImages} />
        </div>
      )}
    </div>
  );
};

export default App;
