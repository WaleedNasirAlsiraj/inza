import ContactApp from "@/components/Contact/ContactApp";
import React from "react";
import { fetchData } from "../../../utils/fetchData";

const page = async () => {
  const bioQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22bio%22%5D%5B0%5D`;

  let contactData = await fetchData(bioQurey);

  return (
    <div>
      <ContactApp contactData={contactData} />
    </div>
  );
};

export default page;
