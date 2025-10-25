import React from "react";
import { Link } from "react-router";

const NewsDetailsCard = ({ news }) => {
  return (
    <div className="space-y-5 p-5 bg-white rounded-lg shadow-xl">
      <img
        className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg transform transition duration-300"
        src={news?.image_url}
        alt={news?.title}
      />
      <h2 className="text-2xl font-semibold">{news?.title}</h2>
      <p className="text-gray-700">{news?.details}</p>
      <Link 
        className="btn btn-secondary hover:bg-orange-500" 
        to={`/category/${news?.category_id}`}
      >
        Back to Category
      </Link>
    </div>
  );
};

export default NewsDetailsCard;
