import NewsApp from "@/components/News/NewsApp";
import React from "react";
import { fetchData } from "../../../utils/fetchData";

const page = async () => {
  const journelQurey = `https://30bohj8a.api.sanity.io/v2022-03-07/data/query/production?query=*%5B_type+%3D%3D+%22journel%22%5D`;

  let newsData = await fetchData(journelQurey);

  return (
    <div>
      <NewsApp newsData={newsData} />
    </div>
  );
};

export default page;
