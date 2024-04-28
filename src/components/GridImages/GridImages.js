import React from "react";
import { urlFor } from "../../../utils/UrlBuilder";
import ImageItem from "./ImageItem";
import { motion } from "framer-motion";

const GridImages = ({ portfolioImages, pdf }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-y-scroll lg:h-fit  flex flex-row items-start flex-wrap w-full h-[90vh] gap-2 "
    >
      {portfolioImages.map((img, index) => (
        <ImageItem pdf={pdf} key={index} index={index} img={img} />
      ))}
    </motion.div>
  );
};

export default GridImages;
