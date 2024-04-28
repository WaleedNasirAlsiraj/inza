"use client";
import { urlFor } from "../../../utils/UrlBuilder";
import usePDFStore from "../../../Store/PDFStore";

const ImageItem = ({ img, index, pdf }) => {
  const { addImage, images, removeImage } = usePDFStore();

  const handleClick = async () => {
    if (!pdf) return;

    if (images.includes(urlFor(img).url())) {
      removeImage(urlFor(img).url());
    } else {
      addImage(urlFor(img).url());
    }
  };

  return (
    <div key={index} onClick={() => handleClick()} className="">
      <img
        className="h-[100px] object-cover"
        style={{ opacity: images.includes(urlFor(img).url()) ? 0.4 : 1 }}
        src={urlFor(img).url()}
      />
    </div>
  );
};

export default ImageItem;
