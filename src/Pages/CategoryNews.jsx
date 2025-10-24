import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCart from "../components/NewsCart";

const CategoryNews = () => {
  const { id } = useParams();
  const data = useLoaderData();

  const [caterygoryNews, setCatergoryNews] = useState([]);

  //   console.log(id, data);

  useEffect(() => {
    if (id == "0") {
      setCatergoryNews(data);
      return;
    } else if (id == "1") {
      const filteredNews = data.filter(
        (news) => news.others.is_today_pick == true
      );
      setCatergoryNews(filteredNews);
    } else {
      const filteredNews = data.filter((news) => news.category_id == id);
      setCatergoryNews(filteredNews);
    }
  }, [data, id]);
  return (
    <div className="my-5 font-bold">
      <h3 className="mb-5">
        Dragon News Home{" "}
        <span className="text-secondary">({caterygoryNews.length})</span>
      </h3>

      <div className="grid grid-cols-1 font-semibold text-xl">
        {caterygoryNews.map((news) => (
          <NewsCart key={news.id} news={news}></NewsCart>
        ))}
      </div>
    </div>
  );
};

export default CategoryNews;
