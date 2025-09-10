import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";

const Login = () => {
  const [error, setError] = useState({});
  const { signIn, setUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const email = form.get("email");
    const password = form.get("password");
    // console.log(email, password);
    signIn(email, password)
      .then((result) => {
        const user = result.user;
        // console.log(user);
        setUser(user);
        navigate(location.state?.from || "/");
      })
      .catch((err) => {
        // const errorMessage = error.message;
        // const errorCode = error.code;
        // console.log(errorMessage, errorCode);
        setError({ ...error, login: err.code });
      });
  };
  return (
    <div className="flex min-h-[calc(100vh-74px)] items-center justify-center">
      <div className="card w-full max-w-lg shrink-0 rounded-none bg-gray-300 p-10">
        <h2 className="text-center text-2xl font-bold">Login</h2>
        <form className="card-body" onSubmit={handleLogin}>
          <div className="form-control mb-2 w-full">
            <label className="label mb-1 text-black">
              <span className="label-text text-black">Email</span>
            </label>
            <input
              name="email"
              type="email"
              className="input w-full text-white"
              placeholder="Email"
            />
          </div>
          <div className="form-control mb-2 w-full">
            <label className="label mb-1 text-black">
              <span className="label-text text-black">Password</span>
            </label>
            <input
              name="password"
              type="password"
              className="input w-full text-white"
              placeholder="Password"
            />

            {error.login && (
              <label className="label text-red-500">
                {error.login || "Error"}
              </label>
            )}
            <label className="label mt-1 mb-1 flex justify-end text-black">
              <a className="link link-hover">Forgot password?</a>
            </label>
          </div>
          <div className="form-control w-full">
            <button className="btn btn-neutral mt-2 w-full">Login</button>
          </div>
        </form>
        <p className="text-center font-semibold">
          Don't have an account?{" "}
          <Link to="/auth/register" className="text-blue-500">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
