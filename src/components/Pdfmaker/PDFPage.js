"use client";

import React from "react";
import GridImages from "../GridImages/GridImages";

const PDFPage = ({ images }) => {
  return (
    <div className="p-5 lg:p-10 ">
      <div className="flex flex-col lg:flex-row gap-10 max-h-screen overflow-y-scroll ">
        <div className="max-w-[300px] ">
          <h1 className="text-xl text-balance hover-underline-animation cursor-progress">
            <span className="font-semibold">PDF</span> Maker
          </h1>
          <p className="text-balance">
            Use this section to create a PDF of my photographs for personal
            reference only. Select the images you wish by clicking the
            thumbnails on the right and organise them according to your
            preferences. Once finished, select "Download PDF" to save the
            document
          </p>
        </div>
        <div>
          <div className="">
            {images.map((project, index) => (
              <>
                <h1 key={index} className="text-xl">{project.title}</h1>

                <div key={index + 1} className="py-5 ">
                  <GridImages pdf={true} portfolioImages={project.images} />
                </div>
              </>
            ))}
          
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFPage;
