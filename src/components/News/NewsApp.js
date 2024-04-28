import React from "react";
import Siderbar from "../Sidebar/Siderbar";
import News from "./News";

const NewsApp = ({ projectsName, newsData }) => {
  return (
    <div className="h-[100svh] w-full overflow-hidden flex  flex-row gap-5">
      <Siderbar projectsName={projectsName} />
      <News newsData={newsData} />
    </div>
  );
};

export default NewsApp;
