import ProjectPage from "@/components/Project/ProjectPage";
import Head from "next/head";

const page = async ({ params }) => {
  const projectsNameQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22project%22%5D%7B%0A++title%2C%0A++++slug+%0A%7D`;

  let projectsName = await fetch(projectsNameQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  projectsName = await projectsName.json();

  projectsName = projectsName.result;

  const projectDataQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22project%22+%26%26+slug.current+%3D%3D+%22${params.slug}%22%5D%5B0%5D%0A`;

  let projectData = await fetch(projectDataQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  projectData = await projectData.json();

  projectData = projectData.result;

  console.log(projectData);

  const audioProjectsQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22audiovisual%22%5D%7B%0A++title%2Cslug%0A%7D`;

  let audioProjects = await fetch(audioProjectsQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  audioProjects = await audioProjects.json();

  audioProjects = audioProjects.result;

  return (
    <div>
      <ProjectPage
        audioProjects={audioProjects}
        projectData={projectData}
        portfolioImages={projectData.images}
        projectsName={projectsName}
      />
    </div>
  );
};

export default page;
