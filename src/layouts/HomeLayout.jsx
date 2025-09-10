import Header from "../components/Header";
import LatestNews from "../components/LatestNews";
import LeftNavbar from "../components/layout-component/LeftNavbar";
import RightNavbar from "../components/layout-component/RightNavbar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const HomeLayout = () => {
  return (
    <div className="font-poppins">
      <header>
        <Header />
        <section className="mx-auto w-11/12">
          <LatestNews />
        </section>
      </header>
      <nav className="mx-auto w-11/12 py-2">
        <Navbar />
      </nav>
      <main className="mx-auto grid w-11/12 gap-3 pt-5 md:grid-cols-12">
        <aside className="col-span-3">
          <LeftNavbar />
        </aside>
        <section className="col-span-6">
          <Outlet />
        </section>
        <aside className="col-span-3">
          <RightNavbar />
        </aside>
      </main>
      <footer>Footer</footer>
    </div>
  );
};

export default HomeLayout;
