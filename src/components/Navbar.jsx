import { Link } from "react-router-dom";
import userIcon from "../assets/user.png";
import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider.jsx";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  return (
    <div className="flex items-center justify-between">
      <div>{user && user.displayName}</div>

      <div className="space-x-5">
        <Link to="/">Home</Link>
        <Link to="/career">Career</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          {user ? (
            <img
              src={user.photoURL}
              alt="user"
              className="h-10 w-10 rounded-full"
            />
          ) : (
            <img src={userIcon} alt="user" className="h-10 w-10 rounded-full" />
          )}
        </div>
        {user ? (
          <button onClick={logOut} className="btn btn-neutral">
            Logout
          </button>
        ) : (
          <Link to="/auth/login" className="btn btn-neutral">
            <span>Login</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
