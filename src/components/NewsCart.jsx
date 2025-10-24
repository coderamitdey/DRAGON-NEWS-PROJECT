import { FaEye, FaStar, FaRegBookmark, FaShareAlt } from "react-icons/fa";
import { Link } from "react-router";

const NewsCart = ({ news }) => {
  const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
    id,
  } = news;

  return (
    <div className="card w-full shadow-md rounded-2xl overflow-hidden mb-5 p-5">
      {/* --- Header Section --- */}
      <div className="flex items-center justify-between p-4">
        {/* Author Info */}
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-sm">{author?.name}</h3>
            <p className="text-xs text-gray-500">
              {new Date(news.author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-3 text-gray-500">
          <button className="hover:text-orange-500 transition-colors">
            <FaRegBookmark className="text-lg" />
          </button>
          <button className="hover:text-orange-500 transition-colors">
            <FaShareAlt className="text-lg" />
          </button>
        </div>
      </div>

      {/* --- Thumbnail --- */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-56 object-cover rounded-md"
        />
      </figure>

      {/* --- Body --- */}
      <div className="card-body">
        {/* Title as link (underline on hover) */}
        <a
          href={`/news/${id}`}
          className="card-title text-lg font-bold leading-snug text-gray-800 hover:text-orange-500 hover:underline transition-all"
        >
          {title}
        </a>

        {/* Details */}
        <p className="text-gray-600 text-sm">
          {details.length > 200 ? details.slice(0, 200) + "..." : details}
        </p>

        {/* Read More Button (orange) */}
        <Link to={`/news-details/${id}`}
          href={`/news/${id}`}
          className="text-orange-500 font-semibold mt-3 hover:underline inline-block"
        >
          Read More →
        </Link>

        {/* --- Footer --- */}
        <div className="flex items-center justify-between mt-4 border-t border-gray-300 pt-3 text-sm text-gray-600">
          {/* Rating with stars */}
          <div className="flex items-center gap-1">
            {[...Array(Math.round(rating?.number || 0))].map((_, idx) => (
              <FaStar key={idx} className="text-yellow-400" />
            ))}
            <span className="ml-1 text-gray-700">{rating?.number}</span>
          </div>

          {/* Views */}
          <div className="flex items-center gap-2">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>

        {/* --- Tags --- */}
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="badge badge-outline badge-sm text-xs capitalize"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsCart;
