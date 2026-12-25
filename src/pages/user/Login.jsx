
import React, { useState } from "react";
import Navbar from "../reusable-pages/Navbar";
import { Link } from "react-router-dom";
import { FaShoppingBag, FaArrowRight, FaEye, FaEyeSlash, FaCheck, FaEnvelope, FaLock } from "react-icons/fa";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const inputClass = "w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3 pl-11 pr-4 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100";
  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7FC] px-4 py-8 sm:px-6 lg:flex lg:items-center lg:justify-center lg:py-12">
        <div className="mx-auto grid min-h-[540px] w-full max-w-5xl overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-purple-100/60 md:grid-cols-2">

          {/* Left Section */}
          <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#9333EA] via-[#7C3AED] to-[#4F46E5] p-10 text-white md:flex lg:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border-[35px] border-white/10" />

            <div className="relative z-10">
              <Link to="/" className="flex w-fit items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl text-purple-600 shadow-lg"><FaShoppingBag /></div>
                <span className="text-2xl font-extrabold tracking-tight">Shoper<span className="text-purple-200">.</span></span>
              </Link>

              <div className="mt-24">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider">WELCOME TO SHOPER</span>
                <h1 className="mt-7 text-4xl font-bold leading-tight lg:text-5xl">Everything you love,<span className="block text-purple-200">all in one place.</span></h1>
                <p className="mt-6 max-w-sm text-sm leading-7 text-purple-100">Discover quality products, explore exciting deals and enjoy a better way to shop online.</p>

                <div className="mt-10 space-y-5">
                  {["Explore the latest collections", "Find products you love", "Enjoy a smooth shopping experience"].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs"><FaCheck /></span>
                      <span className="text-sm font-medium text-white/90">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="relative z-10 border-t border-white/20 pt-6 text-xs text-purple-100">Your everyday shopping destination.</p>
          </section>

          {/* Right Section */}
          <section className="flex flex-col justify-center px-5 py-9 sm:px-10 sm:py-12 lg:px-12">

            {/* Mobile Logo */}
            <Link to="/" className="mb-8 flex items-center gap-2 md:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-lg text-purple-600"><FaShoppingBag /></div>
              <span className="text-xl font-extrabold text-gray-900">Shoper<span className="text-purple-600">.</span></span>
            </Link>

            {/* Heading */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[2px] text-purple-600">Welcome Back</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">Sign in to Shoper</h2>
              <p className="mt-2 text-sm text-gray-500">Welcome back! Please enter your details.</p>
            </div>

            {/* Login Form */}
            <form className="space-y-5">

              {/* Email */}
              <div>
                <label className={labelClass}>Email Address</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" placeholder="Enter your email" required autoComplete="email" className={inputClass} />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-700">Password</label>
                  <Link to="/forgot-password" className="text-xs font-semibold text-purple-600 transition hover:text-purple-800">Forgot password?</Link>
                </div>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type={showPassword ? "text" : "password"} placeholder="Enter your password" required autoComplete="current-password" className={`${inputClass} pr-12`} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-purple-600">{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
                </div>
              </div>

              {/* Remember Me */}
              <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-500">
                <input type="checkbox" className="h-4 w-4 accent-purple-600" />
                Remember me
              </label>

              {/* Submit */}
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-purple-300 active:translate-y-0">Sign In <FaArrowRight /></button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs font-medium text-gray-400">OR</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Google Login */}
            <button type="button" className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-200 hover:bg-purple-50">
              <span className="text-lg font-bold text-blue-600">G</span>
              Continue with Google
            </button>

            {/* Register */}
            <p className="mt-7 text-center text-sm text-gray-500">Don't have an account?<Link to="/register" className="ml-1 font-bold text-purple-600 transition hover:text-purple-800">Create Account</Link></p>

            {/* Footer */}
            <p className="mt-8 text-center text-xs text-gray-400">© {new Date().getFullYear()} Shoper. All rights reserved.</p>
          </section>
        </div>
      </main>
    </>
  );
}

export default Login;
