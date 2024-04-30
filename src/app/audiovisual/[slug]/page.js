import ProjectPage from "@/components/Project/ProjectPage";

export default async function Home({params}) {
  const portfolioQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22audiovisual%22+%26%26+slug.current+%3D%3D+%22${params.slug}%22%5D%5B0%5D`;

  const projectsNameQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22project%22%5D%7B%0A++title%2C%0A++++slug+%0A%7D`;

  const audioProjectsQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22audiovisual%22%5D%7B%0A++title%2Cslug%0A%7D`;

  let audioProjects = await fetch(audioProjectsQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  audioProjects = await audioProjects.json();

  audioProjects = audioProjects.result;

  let projectsName = await fetch(projectsNameQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  projectsName = await projectsName.json();

  projectsName = projectsName.result;

  let portfolioImages = await fetch(portfolioQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  portfolioImages = await portfolioImages.json();

  portfolioImages = portfolioImages.result;

  return (
    <main>
      <ProjectPage
        audioProjects={audioProjects}
        projectData={portfolioImages}
        portfolioImages={portfolioImages.images}
        projectsName={projectsName}
      />
    </main>
  );
}
