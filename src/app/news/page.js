import NewsApp from "@/components/News/NewsApp";
import React from "react";

const page = async () => {
  const projectsNameQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22project%22%5D%7B%0A++title%2C%0A++++slug+%0A%7D`;

  let projectsName = await fetch(projectsNameQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  projectsName = await projectsName.json();

  projectsName = projectsName.result;

  const newsQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22news%22%5D`;

  let newsData = await fetch(newsQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  newsData = await newsData.json();

  newsData = newsData.result;

  const audioProjectsQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22audiovisual%22%5D%7B%0A++title%2Cslug%0A%7D`;

  let audioProjects = await fetch(audioProjectsQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  audioProjects = await audioProjects.json();

  audioProjects = audioProjects.result;


  return (
    <div>
      <NewsApp audioProjects={audioProjects} newsData={newsData} projectsName={projectsName} />
    </div>
  );
};

export default page;
