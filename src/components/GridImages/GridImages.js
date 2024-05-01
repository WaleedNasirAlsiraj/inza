import React from "react";
import ImageItem from "./ImageItem";
import { motion } from "framer-motion";

const GridImages = ({ portfolioImages, pdf }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-y-scroll lg:h-fit  flex flex-row items-start flex-wrap w-full h-fit gap-2 "
    >
      {portfolioImages.map((img, index) => (
        <ImageItem portfolioImages={portfolioImages} pdf={pdf} key={index} index={index} img={img} />
      ))}
    </motion.div>
  );
};

export default GridImages;
