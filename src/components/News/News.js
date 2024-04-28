import React from "react";
import NewsItem from "./NewsItem";

const News = ({ newsData }) => {
  return (
    <div className="p-5 lg:p-10 overflow-y-scroll">
      <div className="flex flex-col gap-10">
        {newsData.map((news, index) => (
          <NewsItem news={news} />
        ))}
      </div>
    </div>
  );
};

export default News;
