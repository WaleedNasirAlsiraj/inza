"use client";

import React, { useEffect, useState } from "react";
import Siderbar from "../Sidebar/Siderbar";
import PDFPage from "./PDFPage";
import PDFControls from "./PDFControls";

const PDFMaker = ({ projectsName, images,audioProjects }) => {
  const [pageLoaded, setPageLoaded] = useState(false);

  useEffect(() => {
    setPageLoaded(true);
  }, []);

  return (
    <div className="h-[100svh] w-full overflow-hidden flex flex-col lg:flex-row xl:flex-row lg:gap-5 ">
      <Siderbar audioProjects={audioProjects} projectsName={projectsName} />
      <PDFPage images={images} />
      {pageLoaded && <PDFControls />}
    </div>
  );
};

export default PDFMaker;
