import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaCheck,
  FaStar,
} from "react-icons/fa6";

const SignUpPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const validatePassword = (password) => {
    const regex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (!validatePassword(formData.password)) {
      toast.error(
        "Password needs 8+ characters, uppercase, lowercase, number and special character."
      );
      return;
    }

    const payload = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      password: formData.password,
      type: "customer",
    };

    try {
      setIsLoading(true);

      const API_URL = import.meta.env.VITE_BACKEND_URL;

      const res = await axios.post(
        `${API_URL}/api/users`,
        payload
      );

      const data = res.data;

      if (data.token) {
        localStorage.setItem("token", data.token);
        toast.success("Welcome to Crystal Beauty!");
        navigate("/dashboard");
      } else {
        toast.success(data.message || "Account created successfully!");
        navigate("/login");
      }
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const passwordRequirements = [
    "At least 8 characters",
    "One uppercase and lowercase letter",
    "At least one number",
    "At least one special character",
  ];

  return (
    <div className="min-h-screen bg-[#F8F3EF] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-[0_20px_70px_rgba(61,48,44,0.10)]">

        {/* LEFT BRAND PANEL */}
        <div className="hidden lg:flex relative flex-col justify-between bg-[#3D302C] text-[#F8F3EF] p-12 xl:p-16 overflow-hidden">

          <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full border border-[#C6A58F]/20" />
          <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full border border-[#C6A58F]/20" />
          <div className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#B88978]/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-[#D6B59F] flex items-center justify-center text-[#D6B59F] font-serif text-2xl">
                C
              </div>
              <div>
                <h2 className="font-serif text-xl tracking-[0.16em]">
                  CRYSTAL
                </h2>
                <p className="text-[9px] tracking-[0.35em] text-[#D6B59F]">
                  BEAUTY & CARE
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            <div className="flex items-center gap-2 mb-6 text-[#D6B59F]">
              <FaStar className="text-xs" />
              <span className="text-xs tracking-[0.3em] uppercase">
                Your beauty journey starts here
              </span>
            </div>

            <h1 className="font-serif text-5xl xl:text-6xl leading-[1.15] mb-7">
              Discover your
              <span className="block italic text-[#D6B59F]">
                natural glow.
              </span>
            </h1>

            <p className="text-[#E8DAD2]/75 text-sm leading-8 max-w-sm">
              Create your Crystal Beauty account and explore a world of
              carefully selected beauty and skincare essentials.
            </p>

            <div className="flex items-center gap-4 mt-10">
              <div className="flex -space-x-3">
                {["C", "B", "G"].map((letter) => (
                  <div
                    key={letter}
                    className="w-10 h-10 rounded-full bg-[#B88978] border-2 border-[#3D302C] flex items-center justify-center text-white font-serif"
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#E8DAD2]/70">
                Beauty, confidence & self-care.
              </p>
            </div>
          </div>

          <p className="relative z-10 text-[10px] tracking-[0.2em] text-[#E8DAD2]/50 uppercase">
            A little luxury, every day.
          </p>
        </div>

        {/* RIGHT SIGNUP FORM */}
        <div className="px-6 py-10 sm:px-12 lg:px-14 xl:px-20 lg:py-14">

          {/* Mobile Brand */}
          <div className="flex justify-center lg:hidden mb-9">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#3D302C] text-[#D6B59F] flex items-center justify-center font-serif text-2xl">
                C
              </div>
              <div>
                <h2 className="font-serif text-lg tracking-[0.15em] text-[#3D302C]">
                  CRYSTAL
                </h2>
                <p className="text-[9px] tracking-[0.3em] text-[#9A765F]">
                  BEAUTY & CARE
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-[#B88978] text-xs tracking-[0.25em] uppercase mb-3">
              Join our community
            </p>

            <h2 className="font-serif text-4xl text-[#3D302C] mb-3">
              Create Account
            </h2>

            <p className="text-sm text-[#9A8176]">
              Sign up to enjoy a more personal beauty experience.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* NAME FIELDS */}
            <div className="grid gap-4 sm:grid-cols-2">

              <div>
                <label htmlFor="firstName" className="block text-xs font-semibold text-[#5D4941] mb-2">
                  First Name
                </label>

                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B88978] text-sm" />
                  <input
                    type="text"
                    id="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    autoComplete="given-name"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-[#F8F3EF] border border-[#E8DAD2] rounded-xl text-sm text-[#3D302C] placeholder:text-[#B7A49A] outline-none focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10 transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lastName" className="block text-xs font-semibold text-[#5D4941] mb-2">
                  Last Name
                </label>

                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B88978] text-sm" />
                  <input
                    type="text"
                    id="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    autoComplete="family-name"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-[#F8F3EF] border border-[#E8DAD2] rounded-xl text-sm text-[#3D302C] placeholder:text-[#B7A49A] outline-none focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10 transition"
                  />
                </div>
              </div>

            </div>

            {/* EMAIL */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-[#5D4941] mb-2">
                Email Address
              </label>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B88978] text-sm" />

                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full pl-11 pr-4 py-3.5 bg-[#F8F3EF] border border-[#E8DAD2] rounded-xl text-sm text-[#3D302C] placeholder:text-[#B7A49A] outline-none focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10 transition"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-[#5D4941] mb-2">
                Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B88978] text-sm" />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  required
                  className="w-full pl-11 pr-12 py-3.5 bg-[#F8F3EF] border border-[#E8DAD2] rounded-xl text-sm text-[#3D302C] placeholder:text-[#B7A49A] outline-none focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A8176] hover:text-[#3D302C]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 mt-3 sm:grid-cols-2">
                {passwordRequirements.map((requirement) => (
                  <p key={requirement} className="flex items-center gap-2 text-[10px] text-[#9A8176]">
                    <FaCheck className="text-[#B88978] text-[9px]" />
                    {requirement}
                  </p>
                ))}
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-semibold text-[#5D4941] mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B88978] text-sm" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  required
                  className="w-full pl-11 pr-12 py-3.5 bg-[#F8F3EF] border border-[#E8DAD2] rounded-xl text-sm text-[#3D302C] placeholder:text-[#B7A49A] outline-none focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A8176] hover:text-[#3D302C]"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 py-4 mt-2 bg-[#3D302C] hover:bg-[#5D4941] text-white rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 shadow-lg shadow-[#3D302C]/10 disabled:opacity-60 disabled:cursor-not-allowed group"
            >
              {isLoading ? "Creating Account..." : "Create My Account"}
              {!isLoading && (
                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
              )}
            </button>

          </form>

          {/* LOGIN LINK */}
          <div className="text-center mt-7">
            <p className="text-sm text-[#9A8176]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#9A765F] hover:text-[#3D302C] transition"
              >
                Sign In
              </Link>
            </p>
          </div>

          <div className="mt-9 pt-6 border-t border-[#E8DAD2] text-center">
            <p className="text-[10px] text-[#B7A49A] tracking-wider">
              BY CREATING AN ACCOUNT, YOU AGREE TO OUR TERMS & PRIVACY POLICY.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
