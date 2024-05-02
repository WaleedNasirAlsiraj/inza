import ProjectPage from "@/components/Project/ProjectPage";
import Head from "next/head";
import { fetchData } from "../../../../utils/fetchData";

const page = async ({ params }) => {
  const projectDataQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22commission%22+%26%26+slug.current+%3D%3D+%22${params.slug}%22%5D%5B0%5D%0A`;

  let projectData = await fetchData(projectDataQurey);

  return (
    <div>
      <ProjectPage
        projectData={projectData}
        portfolioImages={projectData.images}
      />
    </div>
  );
};

export default page;
