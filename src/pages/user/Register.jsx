import React, { useState } from "react";
import Navbar from "../reusable-pages/Navbar";
import { Link } from "react-router-dom";
import { FaShoppingBag, FaEye, FaEyeSlash, FaCheck, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLock } from "react-icons/fa";
import { register } from "../../sevice/UserService";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [error , setError] = useState({});

  const [user , setUser] = useState({name:"" , email:"" , number:"" , password:"" , city:"" , gender:"" })
  
   // validation 
   const validate = () => {
    let errors = {};

    if (!user.name.trim()) {
        errors.name = "Name is required";
    } else if (user.name.length < 3) {
        errors.name = "Minimum 3 characters required";
    }
    if (!user.email.trim()) {
        errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
        errors.email = "Enter a valid email";
    }
    if (!/^[0-9]{10}$/.test(user.number)) {
        errors.number = "Enter a valid 10-digit number";
    }
    if (!user.password) {
        errors.password = "Password is required";
    } else if (user.password.length < 8) {
        errors.password = "Minimum 8 characters required";
    }
    return errors;
 };
  
  // fill data
  const fillData = (e)=>{
       setUser({...user ,[e.target.name]:e.target.value})
  }
 
        
  // send data
  function userRegister(e){
    e.preventDefault();
    const validateStatus = validate();
    setError(validateStatus);
    if(Object.keys(validateStatus).length === 0){
      register(user);
    }
  }
 
  const inputClass = "w-full rounded-xl border border-gray-200 bg-gray-50/70 py-3 pl-11 pr-4 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100";
  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8F7FC] px-4 py-8 sm:px-6 lg:flex lg:items-center lg:justify-center lg:py-12">
        <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-purple-100/60 md:grid-cols-2">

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
                <h1 className="mt-7 text-4xl font-bold leading-tight lg:text-5xl">Shopping made<span className="block text-purple-200">simple for you.</span></h1>
                <p className="mt-6 max-w-sm text-sm leading-7 text-purple-100">Create your account and discover a smarter way to shop. Explore quality products, exclusive deals and a seamless shopping experience.</p>
                <div className="mt-10 space-y-5">
                  {["Discover the latest collections", "Access exclusive deals and offers", "Enjoy a seamless shopping experience"].map((item, index) => (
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
          <section className="px-5 py-9 sm:px-10 sm:py-12 lg:px-12">

            {/* Mobile Logo */}
            <Link to="/" className="mb-8 flex items-center gap-2 md:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-lg text-purple-600"><FaShoppingBag /></div>
              <span className="text-xl font-extrabold text-gray-900">Shoper<span className="text-purple-600">.</span></span>
            </Link>

            {/* Heading */}
            <div className="mb-7">
              <p className="text-xs font-bold uppercase tracking-[2px] text-purple-600">Get Started</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">Create account</h2>
              <p className="mt-2 text-sm text-gray-500">Join Shoper and start exploring today.</p>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={userRegister}>

              {/* Full Name */}
              <div>
                <label className={labelClass}>Full Name</label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" value={user.name} name="name" onChange={fillData} placeholder="Enter your full name" required autoComplete="name" className={inputClass} />
                </div>
              </div>

              {/* Mobile */}
              <div>
                <label className={labelClass}>Mobile Number</label>
                <div className="relative">
                  <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" value={user.number} name="number" onChange={fillData} placeholder="Enter your mobile number" required autoComplete="tel" className={inputClass} />
                </div>
                <p className="text-red-500 ">{error.number}</p>
              </div>

              {/* Email */}
              <div>
                <label className={labelClass}>Email Address</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" value={user.email} name="email" onChange={fillData} placeholder="you@example.com" required autoComplete="email" className={inputClass} />
                </div>
                   <p className="text-red-500 ">{error.email}</p>
              </div>

              {/* City and Gender */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>City</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" value={user.city} name="city" onChange={fillData} placeholder="Your city" required autoComplete="address-level2" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Gender</label>
                  <select name="gender" value={user.gender} onChange={fillData} required defaultValue="" className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-3 text-sm text-gray-600 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100">
                    <option value="" disabled>Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className={labelClass}>Password</label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="password" value={user.password} onChange={fillData}  type={showPassword ? "text" : "password"} placeholder="Create a password" required autoComplete="new-password" className={`${inputClass} pr-12`} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-purple-600">{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
                </div>
                   <p className="text-red-500 ">{error.password}</p>
              </div>

              {/* Terms */}
              <label className="flex cursor-pointer items-start gap-2 pt-1 text-xs leading-5 text-gray-500">
                <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-purple-600" />
                <span>I agree to the <Link to="/terms" className="font-semibold text-purple-600 hover:underline">Terms & Conditions</Link>{" "}and <Link to="/privacy" className="font-semibold text-purple-600 hover:underline">Privacy Policy</Link></span>
              </label>

              {/* Submit */}
              <button type="submit" className="mt-2 w-full rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-purple-300 active:translate-y-0">Create Account</button>
            </form>

            {/* Login */}
            <p className="mt-7 text-center text-sm text-gray-500">Already have an account?<Link to="/login" className="ml-1 font-bold text-purple-600 transition hover:text-purple-800">Sign In</Link></p>
            <p className="mt-8 text-center text-xs text-gray-400">© {new Date().getFullYear()} Shoper. All rights reserved.</p>
          </section>
        </div>
      </main>
    </>
  );
}

export default Register;