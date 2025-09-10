import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const LeftNavbar = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://openapi.programming-hero.com/api/news/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data.data.news_category));
  }, []);
  //   console.log(categories);
  return (
    <div>
      <h2 className="mb-4 font-semibold">
        All Categories ({categories.length})
      </h2>
      <div className="flex flex-col items-start gap-2 text-sm">
        {categories.map((category) => (
          <NavLink
            key={category.category_id}
            className="btn border-none shadow-none"
            to={`/category/${category.category_id}`}
          >
            {category.category_name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default LeftNavbar;
