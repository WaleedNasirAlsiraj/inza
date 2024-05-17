import React from "react";
import ImageItem from "./ImageItem";
import { motion } from "framer-motion";

const GridImages = ({ portfolioImages, pdf }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-y-scroll items-center max-h-screen h-fit pb-20   flex flex-row  flex-wrap !w-full  gap-2 "
    >
      {portfolioImages.map((img, index) => (
        <ImageItem portfolioImages={portfolioImages} pdf={pdf} key={index} index={index} img={img} />
      ))}
    </motion.div>
  );
};

export default GridImages;
