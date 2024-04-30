import PDFMaker from "@/components/Pdfmaker/PDFMaker";
import Siderbar from "@/components/Sidebar/Siderbar";
import React from "react";

const page = async () => {
  const projectsNameQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22project%22%5D%7B%0A++title%2C%0A++++slug+%0A%7D`;

  let projectsName = await fetch(projectsNameQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  projectsName = await projectsName.json();

  projectsName = projectsName.result;

  const imagesQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22project%22%5D%7B%0A++slug%2C+title%2C+images%0A%7D%0A`;

  let images = await fetch(imagesQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  images = await images.json();

  images = images.result;

  const audioProjectsQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22audiovisual%22%5D%7B%0A++title%2Cslug%0A%7D`;

  let audioProjects = await fetch(audioProjectsQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  audioProjects = await audioProjects.json();

  audioProjects = audioProjects.result;

  return (
    <div className="">
      <PDFMaker audioProjects={audioProjects} images={images} projectsName={projectsName} />
    </div>
  );
};

export default page;
