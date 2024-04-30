import ContactApp from "@/components/Contact/ContactApp";
import React from "react";

const page = async () => {
  const contactQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22contact%22%5D%5B0%5D`;

  const projectsNameQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22project%22%5D%7B%0A++title%2C%0A++++slug+%0A%7D`;

  let projectsName = await fetch(projectsNameQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  projectsName = await projectsName.json();

  projectsName = projectsName.result;

  let contactData = await fetch(contactQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  contactData = await contactData.json();

  contactData = contactData.result;

  const audioProjectsQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22audiovisual%22%5D%7B%0A++title%2Cslug%0A%7D`;

  let audioProjects = await fetch(audioProjectsQurey, {
    cache: "no-store",
    credentials: "same-origin",
  });

  audioProjects = await audioProjects.json();

  audioProjects = audioProjects.result;

  return (
    <div>
      <ContactApp audioProjects={audioProjects} projectsName={projectsName} contactData={contactData} />
    </div>
  );
};

export default page;
