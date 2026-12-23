import { useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import {
  FaGoogle,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaLock,
  FaEnvelope,
  FaStar,
} from "react-icons/fa6";

const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const API_URL = import.meta.env.VITE_BACKEND_URL;

  const handleLoginSuccess = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("email", data.user.email);

    toast.success("Welcome back to Crystal Beauty!");

    if (data.user.type === "admin") {
      navigate("/admin", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  };

  // GOOGLE LOGIN
  const googleLogin = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        setIsGoogleLoading(true);

        const result = await axios.post(`${API_URL}/api/users/google`, {
          token: response.access_token,
        });

        if (result.data.message === "user created") {
          toast.success(
            "Your account has been created. You can now log in with Google."
          );
          return;
        }

        if (!result.data.token || !result.data.user) {
          throw new Error("Invalid login response.");
        }

        handleLoginSuccess(result.data);
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            error.message ||
            "Google login failed. Please try again."
        );
      } finally {
        setIsGoogleLoading(false);
      }
    },
    onError: () => {
      toast.error("Google login was unsuccessful.");
      setIsGoogleLoading(false);
    },
  });

  // EMAIL AND PASSWORD LOGIN
  const login = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setIsLoading(true);

      const response = await axios.post(`${API_URL}/api/users/login`, {
        email: email.trim(),
        password,
      });

      if (!response.data.user || !response.data.token) {
        toast.error(response.data.message || "Invalid login details.");
        return;
      }

      handleLoginSuccess(response.data);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to log in. Please check your details."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F3EF]">

      {/* MAIN LOGIN SECTION */}
      <section className="flex items-center justify-center min-h-screen px-4 py-10 sm:px-6 lg:px-10">

        <div className="grid w-full max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-[0_20px_70px_rgba(61,48,44,0.10)] lg:grid-cols-2">

          {/* LEFT EDITORIAL PANEL */}
          <div className="relative hidden min-h-[680px] overflow-hidden bg-[#3D302C] lg:flex">

            {/* Decorative background */}
            <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border border-[#D6B59F]/20" />
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-[#D6B59F]/20" />
            <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-[#D6B59F]/20" />

            <div className="relative z-10 flex flex-col justify-between w-full p-12 xl:p-16">

              {/* Brand */}
              <Link to="/" className="inline-flex items-center gap-3 w-fit">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D6B59F]">
                  <span className="font-serif text-2xl text-[#D6B59F]">C</span>
                </div>

                <div>
                  <h2 className="font-serif text-xl tracking-[0.18em] text-[#F8F3EF]">
                    CRYSTAL
                  </h2>
                  <p className="mt-1 text-[9px] tracking-[0.35em] text-[#D6B59F]">
                    BEAUTY & CARE
                  </p>
                </div>
              </Link>

              {/* Main Message */}
              <div className="my-12">
                <div className="flex items-center gap-3 mb-7">
                  <span className="h-px w-10 bg-[#C6A58F]" />
                  <span className="text-[10px] tracking-[0.3em] text-[#D6B59F]">
                    YOUR BEAUTY JOURNEY
                  </span>
                </div>

                <h1 className="max-w-md font-serif text-5xl leading-[1.2] text-[#F8F3EF] xl:text-6xl">
                  Beauty begins with
                  <span className="mt-2 block italic text-[#D6B59F]">
                    feeling confident.
                  </span>
                </h1>

                <p className="mt-7 max-w-sm text-sm leading-8 text-[#E8DAD2]/75">
                  Discover your favourite beauty essentials and make every
                  moment a little more special with Crystal Beauty.
                </p>

                <div className="flex items-center gap-3 mt-10">
                  <FaStar className="text-[#D6B59F]" />
                  <span className="text-xs tracking-widest text-[#E8DAD2]">
                    A LITTLE LUXURY, EVERY DAY
                  </span>
                </div>
              </div>

              {/* Bottom */}
              <div className="border-t border-[#D6B59F]/20 pt-6">
                <p className="font-serif text-lg italic text-[#D6B59F]">
                  "Celebrate the beauty that is uniquely yours."
                </p>
                <p className="mt-3 text-[10px] tracking-widest text-[#F8F3EF]/50">
                  CRYSTAL BEAUTY © {new Date().getFullYear()}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT LOGIN FORM */}
          <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">

            <div className="w-full max-w-md">

              {/* Mobile Brand */}
              <Link to="/" className="flex items-center justify-center gap-3 mb-12 lg:hidden">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3D302C]">
                  <span className="font-serif text-xl text-[#D6B59F]">C</span>
                </div>

                <div>
                  <h2 className="font-serif text-xl tracking-[0.15em] text-[#3D302C]">
                    CRYSTAL
                  </h2>
                  <p className="text-[9px] tracking-[0.3em] text-[#9A765F]">
                    BEAUTY & CARE
                  </p>
                </div>
              </Link>

              {/* Heading */}
              <div className="mb-9">
                <p className="mb-3 text-[10px] font-semibold tracking-[0.3em] text-[#B88978]">
                  WELCOME BACK
                </p>

                <h2 className="font-serif text-4xl text-[#3D302C] sm:text-5xl">
                  Sign in<span className="text-[#B88978]">.</span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#806B62]">
                  Welcome back! Please enter your details to access your account.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={login} className="space-y-6">

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold tracking-wide text-[#5F4B43]"
                  >
                    EMAIL ADDRESS
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#B88978]" />

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      autoComplete="email"
                      required
                      className="w-full rounded-xl border border-[#E8DAD2] bg-[#F8F3EF]/60 py-4 pl-11 pr-4 text-sm text-[#3D302C] outline-none transition duration-300 placeholder:text-[#A38B80] focus:border-[#B88978] focus:bg-white focus:ring-4 focus:ring-[#B88978]/10"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="password"
                      className="text-xs font-semibold tracking-wide text-[#5F4B43]"
                    >
                      PASSWORD
                    </label>
                  </div>

                  <div className="relative">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#B88978]" />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                      className="w-full rounded-xl border border-[#E8DAD2] bg-[#F8F3EF]/60 py-4 pl-11 pr-12 text-sm text-[#3D302C] outline-none transition duration-300 placeholder:text-[#A38B80] focus:border-[#B88978] focus:bg-white focus:ring-4 focus:ring-[#B88978]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A765F] transition hover:text-[#B88978]"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading || isGoogleLoading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#B88978] py-4 text-xs font-semibold tracking-[0.18em] text-white shadow-lg shadow-[#B88978]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#9A765F] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? "SIGNING IN..." : "SIGN IN"}

                  {!isLoading && (
                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-7">
                <div className="h-px flex-1 bg-[#E8DAD2]" />
                <span className="text-[10px] tracking-[0.15em] text-[#A38B80]">
                  OR CONTINUE WITH
                </span>
                <div className="h-px flex-1 bg-[#E8DAD2]" />
              </div>

              {/* Google Login */}
              <button
                type="button"
                onClick={() => {
                  setIsGoogleLoading(true);
                  googleLogin();
                }}
                disabled={isGoogleLoading || isLoading}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#E8DAD2] bg-white py-4 text-xs font-semibold tracking-wide text-[#5F4B43] transition duration-300 hover:border-[#B88978] hover:bg-[#F8F3EF] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FaGoogle className="text-base text-[#B88978]" />
                {isGoogleLoading ? "CONNECTING..." : "CONTINUE WITH GOOGLE"}
              </button>

              {/* Register */}
              <div className="text-center mt-9">
                <p className="text-sm text-[#806B62]">
                  Don't have an account?{" "}
                  <Link
                    to="/signup"
                    className="font-semibold text-[#B88978] transition hover:text-[#9A765F] hover:underline"
                  >
                    Create an account
                  </Link>
                </p>
              </div>

              {/* Bottom note */}
              <div className="flex items-center justify-center gap-2 mt-10">
                <span className="h-px w-7 bg-[#D6B59F]" />
                <p className="font-serif text-xs italic text-[#A38B80]">
                  Thank you for choosing Crystal Beauty
                </p>
                <span className="h-px w-7 bg-[#D6B59F]" />
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
