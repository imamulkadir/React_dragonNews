import Header from "../components/Header";
import RightNavbar from "../components/layout-component/RightNavbar";
import { Link, useLoaderData } from "react-router-dom";

const NewsDetails = () => {
  const data = useLoaderData();
  const news = data.data[0];
  console.log(news);

  return (
    <div>
      <header>
        <Header />
      </header>
      <main className="mx-auto grid w-11/12 grid-cols-12 gap-3">
        <section className="col-span-9">
          <h2 className="mb-2 font-semibold">Dragon News</h2>
          <div className="card bg-base-100 shadow-sm">
            <figure className="px-10 pt-10">
              <img
                src={news.image_url || news.thumbnail_url}
                alt={news.title}
                className="rounded-xl"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{news.title}</h2>
              <p>{news.details}</p>
              <div className="card-actions mt-2">
                <Link to={`/category/${news.category_id}`}>
                  <button className="btn btn-primary">Back to Category</button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <aside className="col-span-3">
          <RightNavbar />
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
