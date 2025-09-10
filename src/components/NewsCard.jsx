import { FaRegBookmark, FaShareAlt, FaStar } from "react-icons/fa";
import { FaEye } from "react-icons/fa6";
import { Link } from "react-router-dom";

const NewsCard = ({ news }) => {
  const { title, author, rating, total_view, details, thumbnail_url, _id } =
    news;

  return (
    <div className="bg-base-100 mb-6 rounded-md border border-gray-100 px-0 pb-4 shadow-md">
      {/* Author + Date + Icons */}
      <div className="bg-base-200 mb-4 flex items-center justify-between rounded-t-md p-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <h4 className="font-semibold text-gray-800">{author.name}</h4>
            <p className="text-xs text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-gray-500">
          <button>
            <FaRegBookmark size={18} />
          </button>
          <button>
            <FaShareAlt size={18} />
          </button>
        </div>
      </div>

      {/* Title */}
      <h2 className="mb-3 px-4 text-lg leading-snug font-bold text-gray-900">
        {title}
      </h2>

      {/* Thumbnail */}
      <img
        src={thumbnail_url}
        alt={title}
        className="mb-3 h-96 w-full rounded-lg object-cover px-4"
      />

      {/* Details */}
      <p className="mb-2 px-4 text-sm text-gray-600">
        {details.length > 150 ? details.slice(0, 150) + "..." : details}
      </p>
      <Link to={`/news/${_id}`}>
        <button className="px-4 text-sm font-semibold text-orange-600 hover:underline">
          Read More
        </button>
      </Link>

      {/* Footer: Ratings + Views */}
      <div className="mt-4 flex items-center justify-between border-t px-4 pt-3 text-sm text-gray-600">
        <div className="flex items-center gap-1 text-orange-500">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={i < Math.round(rating.number) ? "fill-orange-500" : ""}
            />
          ))}
          <span className="ml-1 text-gray-700">{rating.number}</span>
        </div>
        <div className="flex items-center gap-1">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
