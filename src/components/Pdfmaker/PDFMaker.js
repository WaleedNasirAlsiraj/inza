"use client";
import React from "react";
import Siderbar from "../Sidebar/Siderbar";
import PDFPage from "./PDFPage";
import PDFControls from "./PDFControls";

const PDFMaker = ({ projectsName, images }) => {
  return (
    <div className="h-[100svh] w-full overflow-hidden flex flex-col lg:flex-row xl:flex-row   lg:gap-5 ">
      <Siderbar projectsName={projectsName} />
      <PDFPage images={images} />
      <PDFControls />
    </div>
  );
};

export default PDFMaker;
