import React, { useState } from "react";
import { auth } from "../../Firebase/firebase.config";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../../Store/Reducers/UsersSlice";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { Link } from "react-router";
import Banner from "../../Shared/Banner";
import { useForm } from "react-hook-form"; // ✅ CHANGED: added
import useAuth from "../../Hooks/useAuth";
const Register = () => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = React.useState(false);
  const [user, setUser] = useState(null);

  const { createUser, signOUT } = useAuth();

  // ✅ CHANGED: regex kept but used inside react-hook-form
  const regexForPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[a-z]).{6,}$/;

  // ✅ CHANGED: react-hook-form setup
  const {
    register, // replaces name, required, onChange
    handleSubmit, // replaces manual handleSubmit(e)
    formState: { errors }, // replaces errorMessage state // replaces e.target.reset()
  } = useForm();

  // ❌ REMOVED:
  // const [errorMessage, setErrorMessage] = React.useState("");
  // const handlePasswordChange = () => {}
  const handleSignOut = (uid) => {
    console.log("pressed", uid);

    setUser(null);
    dispatch(removeUser(uid));
    signOUT(auth);
  };

  // ✅ CHANGED: submit handler now receives form data
  const onSubmit = (data) => {
    const { email, password, terms, firstname, lastname } = data;
    console.log(createUser);
    if (!terms) {
      Swal.fire({
        title: "Terms and Conditions",
        text: "You must accept the terms and conditions to register.",
        icon: "error",
      });
      console.log(user?.firstname);
      return;
    }
    createUser(email, password).then((result) => {
      setUser({
        email: result?.user?.email || email,
        firstname: firstname,
        lastname: lastname,
        uid: result?.user?.uid,
        displayName: result?.user?.displayName
          ? result?.user?.displayName
          : result.user.email.split("@")[0],
        photoURL: result?.user?.photoURL,
      });
      dispatch(
        addUser({
          email: result.user.email,
          firstname: firstname,
          lastname: lastname,
          uid: result.user.uid,
          username: result.user.displayName
            ? result.user.displayName
            : result.user.email.replace("@gmail.com", ""),
        })
      );
    });
    // ✅ CHANGED: terms validation moved here
  };
  return (
    <>
      <div className="flex-1 bg-cover w-full md:max-h-[85vh] flex items-center justify-center my-8">
        <div className="max-w-lg mx-auto flex flex-col gap-12 px-6 rounded-lg">
          <h1 className="text-6xl font-bold text-center text-primary">
            Register
          </h1>

          {/* ✅ CHANGED: handleSubmit from react-hook-form */}
          {user ? (
            <>
              <button
                onClick={() => handleSignOut(user?.uid)}
                className="btn btn-outline btn-primary rounded-full"
              >
                Sign Out
              </button>

              <div className="text-center">
                <h2 className="font-bold">
                  {user?.displayName}
                  {console.log(user?.displayName)}
                </h2>
                <img
                  src={user?.photoURL}
                  alt={user?.displayName}
                  className="w-24 rounded-full mx-auto mt-4"
                />
              </div>
            </>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-6 text-primary"
            >
              {/* ================= First Name ================= */}
              <div className="flex gap-2">
                <label className="input input-primary w-full">
                  <input
                    type="text"
                    placeholder="firstname"
                    // ✅ CHANGED
                    {...register("firstname", {
                      required: "First name is required",
                    })}
                  />
                </label>
                {/* ================= Last Name ================= */}
                <label className="input input-primary w-full">
                  <input
                    type="text"
                    placeholder="lastname"
                    // ✅ CHANGED
                    {...register("lastname", {
                      required: "last name is required",
                    })}
                  />
                </label>
              </div>
              {/* ================= EMAIL ================= */}
              <label className="input input-primary w-full">
                <input
                  type="email"
                  placeholder="Email"
                  // ✅ CHANGED
                  {...register("email", {
                    required: "Email is required",
                  })}
                />
              </label>
              {errors.email && (
                <p className="text-error text-sm">{errors.email.message}</p>
              )}

              {/* ================= PASSWORD ================= */}
              <div className="flex items-center">
                <label className="input input-primary w-full rounded-e-none">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    // ✅ CHANGED: validation moved here
                    {...register("password", {
                      required: "Password is required",
                      pattern: {
                        value: regexForPassword,
                        message:
                          "Must include uppercase, lowercase and a number (min 6 chars)",
                      },
                    })}
                  />
                </label>

                {/* ✅ CHANGED: type=button prevents submit */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="btn btn-primary rounded-s-none"
                >
                  {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                </button>
              </div>

              {errors.password && (
                <p className="text-error text-sm">{errors.password.message}</p>
              )}

              {/* ================= TERMS ================= */}
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="checkbox"
                  // ✅ CHANGED
                  {...register("terms")}
                />
                Accept Terms and Conditions
              </label>

              {/* ================= SUBMIT ================= */}
              <button
                type="submit"
                className="btn btn-outline btn-primary rounded-full w-full"
              >
                Create Account
              </button>

              {/* ================= REDIRECT ================= */}
              <p className="text-center">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="link text-primary hover:text-accent font-bold"
                >
                  Login here
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  );
};

export default Register;
