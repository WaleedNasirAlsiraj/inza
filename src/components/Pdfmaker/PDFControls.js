import React, { useEffect, useState } from "react";
import usePDFStore from "../../../Store/PDFStore";
import { motion } from "framer-motion";
import { PDFDownloadLink } from "@react-pdf/renderer";
import PDFDocument from "./Document";
import { fetchImageAsBase64 } from "../../../utils/FetchImagesBase64";

const PDFControls = () => {
  const { images, removeImage } = usePDFStore();

  const [imagesArray, setImagesArray] = useState([]);
  const [debouncedImages, setDebouncedImages] = useState([]);
  const [loadingImages, setLoadingImages] = useState(false);

  useEffect(() => {
    const fetchImagesData = async () => {
      setLoadingImages(true);
      const imageDataPromises = debouncedImages.map(async (img) => {
        try {
          const base64 = await fetchImageAsBase64(img);
          return base64;
        } catch (error) {
          console.error("Error fetching image:", error);
          return null;
        }
      });

      const imageDataArray = await Promise.all(imageDataPromises);
      setImagesArray(imageDataArray);
      setLoadingImages(false);
    };

    fetchImagesData();
  }, [debouncedImages]);

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      setDebouncedImages(images);
    }, 500); // Adjust debounce delay as needed

    return () => clearTimeout(debounceTimeout);
  }, [images]);

  return (
    <motion.div
      initial={{ y: 200 }}
      animate={{ y: images.length >= 1 ? 0 : 200 }}
      transition={{ type: "smooth", ease: "easeOut" }}
      className="fixed flex flex-row items-center bottom-0 w-full h-[200px]"
      style={{ backgroundColor: "rgba(255,255,255,0.8)" }}
    >
      <div className="flex whitespace-nowrap flex-col justify-around w-fit p-5 lg:p-10 h-full">
        <h1 className="font-semibold text-xl">Selection</h1>
        <PDFDownloadLink
          document={<PDFDocument images={imagesArray} />}
          fileName="document.pdf"
          disabled={loadingImages}
          className="border-2 border-[#808080] px-5 py-3"
        >
          {({ loading }) => (loading ? "Loading document..." : "Download PDF")}
        </PDFDownloadLink>
      </div>
      <div className="flex overflow-x-scroll flex-row gap-5">
        {images.map((img, index) => (
          <img
            onClick={() => removeImage(img)}
            className="h-[150px]"
            src={img}
            key={index}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default PDFControls;
