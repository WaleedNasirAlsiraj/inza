"use client"

import { PortableText } from "next-sanity";
import React from "react";
import { urlFor } from "../../../utils/UrlBuilder";
import GridImages from "../GridImages/GridImages";

const NewsItem = ({ news }) => {
  return (
    <div>
      <div className="flex flex-row gap-2 mb-3 flex-wrap">
        {/* {news.images.map((img, index) => (
          <img className="h-[100px] lg:h-[200px]" src={urlFor(img).url()} />
        ))} */}
          <GridImages portfolioImages={news.images} />
      </div> 
      <div className="flex flex-col">
        <h1 className="text-xl w-fit mb-2 !text-[#202020] hover-underline-animation cursor-progress">
          {news.title}
        </h1>
        <PortableText value={news.content} />
        <p className="!text-[#202020] mt-2">{news._createdAt.slice(0, 10)}</p>
      </div>
    </div>
  );
};

export default NewsItem;
