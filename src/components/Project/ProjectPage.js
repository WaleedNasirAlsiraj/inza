"use client";

import React, { useEffect, useRef, useState } from "react";
import Siderbar from "../Sidebar/Siderbar";
import SliderWrapper from "../App/SliderWrapper";
import useGlobalStore from "../../../Store/Store";
import { AnimatePresence, motion } from "framer-motion";
import GridImages from "../GridImages/GridImages";
import { PortableText } from "next-sanity";

const App = ({ portfolioImages, projectsName, projectData }) => {
  const swiperRef = useRef(null);

  console.log("project: ", projectData);

  const { slider, info, setInfo } = useGlobalStore();

  return (
    <div className="h-[100svh] w-full overflow-hidden flex flex-col lg:flex-row xl:flex-row  lg:gap-5 ">
      <Siderbar
        project={true}
        swiperRef={swiperRef}
        projectsName={projectsName}
      />

      <div className="relative">
        {slider && (
          <SliderWrapper
            swiperRef={swiperRef}
            portfolioImages={portfolioImages}
          />
        )}
        {!slider && (
          <div className="p-5 lg:p-7 ">
            <GridImages portfolioImages={portfolioImages} />
          </div>
        )}
        <AnimatePresence>
          {info && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ backgroundColor: "rgba(255,255,255,0.95)" }}
              className="fixed p-5 lg:p-7 z-[999] top-0 w-full h-full "
            >
              <div className="max-w-[80vw]">
                <PortableText value={projectData.info} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
