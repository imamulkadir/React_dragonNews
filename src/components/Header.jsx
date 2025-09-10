import moment from "moment";
import logo from "../assets/logo.png";

const Header = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-4 text-center">
      <div>
        <img className="w-[600px]" src={logo} alt="logo" />
      </div>
      <h2 className="text-gray-500">Journalism That Fights For You</h2>
      <p>{moment().format("dddd, MMMM Do YYYY")}</p>
    </div>
  );
};

export default Header;
