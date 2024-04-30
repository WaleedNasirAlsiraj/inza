import React from "react";
import Siderbar from "../Sidebar/Siderbar";
import News from "./News";

const NewsApp = ({ projectsName, newsData, audioProjects }) => {
  return (
    <div className="h-[100svh] w-full overflow-hidden flex flex-col lg:flex-row xl:flex-row  lg:gap-5 ">
      <Siderbar audioProjects={audioProjects} projectsName={projectsName} />
      <News newsData={newsData} />
    </div>
  );
};

export default NewsApp;
