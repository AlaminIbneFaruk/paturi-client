import { useState } from "react";
import { Link } from "react-router";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useForm } from "react-hook-form";
import Banner from "../../Shared/Banner";
import useAuth from "../../Hooks/useAuth";
import SociaLogin from "../../Components/Auth/SociaLogin";

const Login = () => {
  const [user, setUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const { signIn, signOut } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  /* ---------------- Social Login ---------------- */

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
  };

  /* ---------------- Email Login ---------------- */
  const onSubmit = async (data) => {
    const { email, password } = data;
    try {
      const result = await signIn(email, password);
      setUser(result.user);
      reset();
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <>
      <div className="flex-1 bg-cover w-full flex items-center justify-center my-8">
        <div className="py-12 flex flex-col gap-8 mx-auto backdrop-blur-lg px-6 rounded-lg">
          <h1 className="text-5xl font-bold text-center text-primary">Login</h1>

          {user ? (
            <>
              <button
                onClick={handleSignOut}
                className="btn btn-outline btn-primary rounded-full w-full"
              >
                Sign Out
              </button>

              <div className="text-center">
                <h2 className="font-bold text-4xl">{user.displayName}</h2>
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="w-24 rounded-full mx-auto mt-4"
                />
              </div>
            </>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-6 w-full"
            >
              {/* Email */}
              <label className="input input-primary w-full">
                <input
                  type="email"
                  placeholder="mail@site.com"
                  {...register("email", {
                    required: "Email is required",
                  })}
                />
              </label>
              {errors.email && (
                <p className="text-error text-sm">{errors.email.message}</p>
              )}

              {/* Password */}
              <label className="input input-primary w-full flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 8 characters",
                    },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="btn btn-ghost"
                >
                  {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                </button>
              </label>
              {errors.password && (
                <p className="text-error text-sm">{errors.password.message}</p>
              )}

              {/* Email Login */}
              <button
                type="submit"
                className="btn btn-outline btn-primary rounded-full w-full"
              >
                Sign In With Email
              </button>

              <span className="text-center">
                Don&apos;t have an account?{" "}
                <Link to="/register" className="text-primary font-bold link">
                  Register
                </Link>
              </span>
              <SociaLogin></SociaLogin>
            </form>
          )}
        </div>
      </div>
    </>
  );
};

export default Login;
