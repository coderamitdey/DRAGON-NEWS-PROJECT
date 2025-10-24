import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Register = () => {

  const {createUser, setUser} = use(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();
    console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log({name, photo, email, password});
    createUser(email, password)
    .then((result) =>{
            const user = result.user;
            // console.log(user);
            setUser(user);
    })
    .catch(error=>{
      console.log(error.message);
    })
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <form onSubmit={handleRegister} className="card-body">
          <h2 className="font-semibold text-2xl text-center">
            Register your account
          </h2>
          <fieldset className="fieldset">
            <label className="label">
              Your Name
            </label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Enter your name"
              required
            />

            <label className="label">
              Photo URL
            </label>
            <input
              type="text"
              name="photo"
              className="input"
              placeholder="Enter your photo url"
              required
            />

            <label className="label">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Enter your email"
              required
            />

            <label className="label">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Enter your password"
              required
            />

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
            <p className="pt-2 font-semibold">
              Already Have An Account? Please{" "}
              <Link
                className="font-semibold text-secondary underline"
                to="/auth/login"
              >
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
