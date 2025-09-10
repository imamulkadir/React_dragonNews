import { useLoaderData } from "react-router-dom";
import NewsCard from "../components/NewsCard";

const CategoryNews = () => {
  const { data: news } = useLoaderData();
  //   console.log(news);

  return (
    <div>
      <h2 className="mb-2 font-semibold">Dragon News Home</h2>
      <p className="text-gray-500">{news.length} found for this category</p>
      <div>
        {news.map((singleNews) => (
          <NewsCard key={singleNews._id} news={singleNews} />
        ))}
      </div>
    </div>
  );
};

export default CategoryNews;
