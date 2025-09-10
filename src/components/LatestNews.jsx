import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";

const LatestNews = () => {
  return (
    <div className="bg-base-200 flex items-center gap-2 overflow-hidden">
      <p className="bg-[#D72050] px-4 py-2 text-white">Latest</p>
      <Marquee pauseOnHover className="gap-4">
        <Link to="/news">
          <p className="text-gray-500 hover:text-white">
            Stay updated with the latest news and stories from around the world.
          </p>
        </Link>
        <Link to="/news">
          <p className="text-gray-500 hover:text-white">
            Stay updated with the latest news and stories from around the world.
          </p>
        </Link>
        <Link to="/news">
          <p className="text-gray-500 hover:text-white">
            Stay updated with the latest news and stories from around the world.
          </p>
        </Link>
        <Link to="/news">
          <p className="text-gray-500 hover:text-white">
            Stay updated with the latest news and stories from around the world.
          </p>
        </Link>
      </Marquee>
    </div>
  );
};

export default LatestNews;
