import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState({});
  const { createUser, setUser, updateUser } = useContext(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get("name");
    if (
      !name ||
      name.length < 4 ||
      name.length > 20 ||
      !name.match(/^[a-zA-Z]+$/)
    ) {
      setError({
        ...error,
        register: "Name must be 4 to 20 letters only",
      });
      return;
    }

    const photo = form.get("photo");
    if (!photo || !photo.match(/^https:\/\/.+$/)) {
      setError({
        ...error,
        register: "Enter a valid photo URL (https://)",
      });
      return;
    }

    const email = form.get("email");
    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError({
        ...error,
        register: "Enter a valid email address",
      });
      return;
    }

    const password = form.get("password");
    if (
      !password ||
      !password.match(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()])[A-Za-z\d!@#$%^&*()]{6,20}$/,
      )
    ) {
      setError({
        ...error,
        register:
          "Password must be 6 to 20 chars with A-Z, a-z, 0-9 & special char",
      });
      return;
    }

    // console.log(name, photo, email, password);

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        // console.log(user);
        setUser(user);
        updateUser({ displayName: name, photoURL: photo }).then(() => {
          navigate("/");
        });
      })
      .catch((err) => {
        // const errorMessage = error.message;
        // const errorCode = error.code;
        // console.log(errorMessage, errorCode);
        setError({ ...error, register: err.code });
      });
  };
  return (
    <div className="flex min-h-[calc(100vh-74px)] items-center justify-center">
      <div className="card w-full max-w-lg shrink-0 rounded-none bg-gray-300 p-10">
        <h2 className="text-center text-2xl font-bold">Register</h2>
        <form className="card-body" onSubmit={handleRegister}>
          <div className="form-control mb-2 w-full">
            <label className="label mb-1 text-black">
              <span className="label-text text-black">Name</span>
            </label>
            <input
              name="name"
              type="text"
              className="input w-full text-white"
              placeholder="Name"
            />
          </div>
          <div className="form-control mb-2 w-full">
            <label className="label mb-1 text-black">
              <span className="label-text text-black">Photo URL</span>
            </label>
            <input
              name="photo"
              type="text"
              className="input w-full text-white"
              placeholder="Photo URL"
            />
          </div>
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
            {error.register && (
              <label className="label mt-1 text-sm text-wrap text-red-500">
                {error.register || "Error"}
              </label>
            )}
          </div>
          {/* <div className="form-control mb-2 w-full">
            <label className="label mb-1 text-black">
              <span className="label-text text-black">Confirm Password</span>
            </label>
            <input
              name="confirmPassword"
              type="password"
              className="input w-full text-white"
              placeholder="Confirm Password"
            />
          </div> */}
          {/* <div className="form-control mb-2 w-full space-x-2">
            <input
              name="termsAndConditions"
              type="checkbox"
              className="checkbox border-gray-400 text-black"
            />
            <label className="label mb-1 text-black">
              <span className="label-text text-black">
                I agree to the terms and conditions
              </span>
            </label>
          </div> */}
          <div className="form-control w-full">
            <button className="btn btn-neutral mt-4 w-full">Register</button>
          </div>
        </form>
        <p className="text-center font-semibold">
          Already have an account?{" "}
          <Link to="/auth/login" className="text-blue-500">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
