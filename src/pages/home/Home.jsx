import React, { useEffect } from "react";
import { FaStar, FaBus, FaShieldAlt, FaHeadset, FaUndoAlt, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import BestSellerCard from "../reusable-pages/BestSellercard";
import Footer from "../reusable-pages/Footer";
import ReviewCard from "../reusable-pages/reviewCard";
import ItemHeading from "../reusable-pages/itemHeading";
import NewLaunch from "../reusable-pages/newLaunch";
import Navbar from "../reusable-pages/Navbar";

const features = [
  { icon: <FaBus />, title: "Fast Delivery", desc: "Quick doorstep delivery" },
  { icon: <FaHeadset />, title: "24/7 Support", desc: "We're always here" },
  { icon: <FaShieldAlt />, title: "Secure Payment", desc: "Safe transactions" },
  { icon: <FaUndoAlt />, title: "Easy Returns", desc: "7-day return policy" }
];

function Home() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic", offset: 60 });
  }, []);

  return (
    <>
    <Navbar></Navbar>
    <div className="w-full overflow-hidden bg-white text-zinc-800">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-purple-50">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-violet-200/40 blur-[100px]" />
        <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-purple-200/40 blur-[100px]" />

        <div className="relative mx-auto grid min-h-[620px] max-w-[1500px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-10 lg:grid-cols-[0.85fr_1.3fr_0.85fr]">

          {/* LEFT IMAGE */}
          <div className="mx-auto hidden w-full max-w-[320px] sm:block">
            <div data-aos="fade-right" className="group relative h-[420px] overflow-hidden rounded-[100px_20px_100px_20px] border-[5px] border-white shadow-xl shadow-violet-200/60">
              <img src="/hero1.jpg" alt="Premium fashion collection" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute bottom-5 left-4 rounded-xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md">
                <p className="text-sm font-bold text-violet-700">Premium Collection</p>
                <p className="text-xs text-zinc-500">Explore your style</p>
              </div>
            </div>
          </div>

          {/* CENTER CONTENT */}
          <div className="flex flex-col items-center text-center">
            <h1 data-aos="zoom-in" className="mt-7 text-6xl font-black tracking-tighter text-zinc-900 sm:text-7xl lg:text-8xl">
              SHOPER<span className="text-violet-600">.</span>
            </h1>

            <h2 data-aos="fade-up" data-aos-delay="100" className="mt-4 bg-gradient-to-r from-violet-700 to-purple-500 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
              New Fashion
            </h2>

            <p data-aos="fade-up" data-aos-delay="200" className="mt-5 max-w-sm text-sm leading-7 text-zinc-500 sm:text-base">
              Discover premium fashion curated for the modern generation. Upgrade your style and express your personality.
            </p>

            <Link to="/search" data-aos="fade-up" data-aos-delay="300">
              <button className="group mt-8 flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-violet-300/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-300/60">
                Shop Now <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
            </Link>

            {/* STATISTICS */}
            <div data-aos="fade-up" data-aos-delay="400" className="mt-10 flex w-full max-w-md items-center justify-around rounded-2xl border border-violet-100 bg-white/80 px-4 py-5 shadow-lg shadow-violet-100/50 backdrop-blur-md">
              <div>
                <h3 className="text-2xl font-black text-zinc-900">10K+</h3>
                <p className="mt-1 text-[10px] text-zinc-500 sm:text-xs">Customers</p>
              </div>
              <div className="h-10 w-px bg-violet-100" />
              <div>
                <h3 className="text-2xl font-black text-zinc-900">500+</h3>
                <p className="mt-1 text-[10px] text-zinc-500 sm:text-xs">Products</p>
              </div>
              <div className="h-10 w-px bg-violet-100" />
              <div>
                <h3 className="flex items-center gap-1 text-2xl font-black text-zinc-900">4.9 <FaStar className="text-yellow-400" /></h3>
                <p className="mt-1 text-[10px] text-zinc-500 sm:text-xs">Rating</p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGES */}
          <div className="mx-auto hidden w-full max-w-[320px] flex-col gap-5 sm:flex">
            <div data-aos="fade-left" data-aos-delay="150" className="group h-[190px] overflow-hidden rounded-[20px_100px_20px_100px] border-[5px] border-white shadow-xl shadow-violet-200/60">
              <img src="/hero2.jpg" alt="Latest fashion" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div data-aos="fade-left" data-aos-delay="300" className="group h-[220px] overflow-hidden rounded-[100px_20px_100px_20px] border-[5px] border-white shadow-xl shadow-violet-200/60">
              <img src="/hero3.jpg" alt="Modern fashion" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-[1500px] px-4 py-12 sm:px-10">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {features.map((item, index) => (
            <div key={item.title} data-aos="fade-up" data-aos-delay={index * 100} className="group flex items-center gap-3 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100 sm:gap-4 sm:p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-600 transition-colors duration-300 group-hover:bg-violet-600 group-hover:text-white">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xs font-bold sm:text-sm">{item.title}</h3>
                <p className="mt-1 text-[9px] text-zinc-500 sm:text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="mx-auto max-w-[1500px] px-4 py-8 sm:px-10">
        <div className="mb-7">
          <p className="text-xs font-bold tracking-[3px] text-violet-600">SPECIAL OFFERS</p>
          <h2 className="mt-2 text-2xl font-black text-zinc-900 sm:text-3xl">Offers Just For You<span className="text-violet-600">.</span></h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div data-aos="fade-right" className="group h-48 overflow-hidden rounded-3xl shadow-md sm:h-64">
            <img src="/banner.png" alt="Special offer" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div data-aos="fade-left" className="group h-48 overflow-hidden rounded-3xl shadow-md sm:h-64">
            <img src="/banner2.png" alt="Fashion sale" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </div>
      </section>

      {/* TRENDING ITEMS */}
      <section className="mt-8 bg-gradient-to-b from-violet-50/70 to-white py-8">
        <div className="mx-auto max-w-[1500px]">
          <ItemHeading data="Trending Items" />
          <div className="flex gap-5 overflow-x-auto px-5 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <BestSellerCard image="/trending/trending1.jpg" name="Girl Tshirt" count={1000} />
            <BestSellerCard image="/trending/trending-smartphone.jpg" name="New Smartphone" count={1000} />
            <BestSellerCard image="/trending/trending-watch.jpg" name="Smart Watch" count={1000} />
            <BestSellerCard image="/trending/trending-tshirt.jpg" name="Best Tshirt" count={1000} />
            <BestSellerCard image="/trending/trending-music.jpg" name="Music Box" count={1000} />
            <BestSellerCard image="/trending/trending-smartphone.jpg" name="New Smartphone" count={1000} />
            <BestSellerCard image="/trending/trending-watch.jpg" name="Smart Watch" count={1000} />
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="mx-auto max-w-[1500px] py-10">
        <ItemHeading data="New Arrivals" />
        <div className="flex h-64 gap-5 overflow-x-auto px-5 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <NewLaunch img="/newL.png" />
          <NewLaunch img="/newL2.png" />
          <NewLaunch img="/newL.png" />
          <NewLaunch img="/newL2.png" />
          <NewLaunch img="/newL.png" />
        </div>
      </section>

      {/* EXPLORE BANNER */}
      <section className="relative mx-4 mb-16 overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-violet-600 to-purple-500 px-5 py-14 text-center shadow-xl shadow-violet-200 sm:mx-10 sm:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-purple-300/20 blur-3xl" />

        <div data-aos="zoom-in" className="relative">
          <p className="text-xs font-bold tracking-[4px] text-purple-100">DISCOVER MORE</p>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">Find Your Perfect Style</h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-purple-100 sm:text-base">
            Explore our latest collection and discover products that match your personality.
          </p>
          <Link to="/search">
            <button className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-violet-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-violet-50">
              Explore More <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
          </Link>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="bg-gradient-to-b from-violet-50/70 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-5 px-5">
            <p className="text-xs font-bold tracking-[3px] text-violet-600">CUSTOMER FEEDBACK</p>
          </div>

          <ItemHeading data="Reviews" />

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto p-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ReviewCard name="Alok Kumar Verma" review="Great product quality and excellent service." />
            <ReviewCard name="Rahul Sharma" review="Amazing experience. The product was worth the price." />
            <ReviewCard name="Priya Singh" review="Very good quality and a smooth shopping experience." />
            <ReviewCard name="Aman Gupta" review="Loved the product. Would definitely recommend it." />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
    </>
  );
}

export default Home;