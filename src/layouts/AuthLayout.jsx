import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const AuthLayout = () => {
  return (
    <div className="font-poppins bg-[#f3f3f3] text-black">
      <header className="mx-auto w-11/12 py-4">
        <Navbar />
      </header>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
