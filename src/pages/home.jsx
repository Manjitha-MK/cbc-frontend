import { Carousel } from "flowbite-react";
import myimage from "../assets/images/homepage2.avif";
import myimage2 from "../assets/images/homepage4.avif";
import myimage3 from "../assets/images/homepage3.jpg";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Productcard from "../components/productCard";
import banner from "../assets/images/banner image.jpg";
import { ArrowRight, Sparkles, Heart, Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loadingStatus, setLoadingStatus] = useState("loading");

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/products`)
      .then((res) => {
        setProducts(res.data.products || []);
        setLoadingStatus("loaded");
      })
      .catch((err) => {
        toast.error("Failed to fetch products");
        setLoadingStatus("error");
        console.error(err);
      });
  }, []);

  const slides = [
    {
      image: myimage,
      subtitle: "THE ART OF SELF-CARE",
      title: "Your Skin Deserves",
      highlight: "The Best Care.",
      description:
        "Discover carefully selected skincare essentials designed to bring out your natural beauty.",
    },
    {
      image: myimage2,
      subtitle: "BEAUTY BEGINS WITH YOU",
      title: "Feel Beautiful.",
      highlight: "Every Day.",
      description:
        "Give your skin the attention it deserves with products that make every day feel special.",
    },
    {
      image: myimage3,
      subtitle: "YOUR BEAUTY, OUR PASSION",
      title: "A Little Care.",
      highlight: "A Lot of Glow.",
      description:
        "Explore beauty essentials that help you feel confident, refreshed, and naturally radiant.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F3EF]">

      {/* ======================================
          HERO BANNER
      ====================================== */}

      <section className="relative mx-auto w-full max-w-[1600px] px-3 pt-4 sm:px-5 lg:px-8 lg:pt-6">
        <div className="group relative h-[480px] overflow-hidden rounded-2xl sm:h-[550px] lg:h-[650px]">

          <img
            src={banner}
            alt="Crystal Beauty skincare collection"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#2B211E]/75 via-[#3D302C]/35 to-transparent" />

          <div className="relative z-10 flex items-center h-full px-6 sm:px-12 lg:px-20">
            <div className="max-w-2xl">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-medium tracking-[0.25em] text-white backdrop-blur-md">
                <Sparkles size={14} />
                YOUR BEAUTY, OUR PASSION
              </div>

              <h1 className="text-4xl font-light leading-tight tracking-wide text-white sm:text-5xl lg:text-7xl">
                Discover Your
                <span className="mt-2 block font-semibold text-[#E8DAD2]">
                  Natural Beauty.
                </span>
              </h1>

              <p className="max-w-lg mt-6 text-sm leading-7 text-white/85 sm:text-base">
                Beautiful skin begins with the right care. Explore our
                collection of beauty and skincare essentials, carefully
                selected for your everyday routine.
              </p>

              <button
                onClick={() => navigate("/products")}
                className="group mt-9 inline-flex items-center gap-4 rounded-full bg-[#B88978] px-8 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#9A765F] hover:shadow-xl"
              >
                EXPLORE COLLECTION
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <p className="mt-8 text-xs tracking-[0.3em] text-white/70">
                CARE • BEAUTY • CONFIDENCE
              </p>
            </div>
          </div>

          <div className="absolute hidden text-right bottom-7 right-8 text-white/80 sm:block">
            <p className="text-xs tracking-[0.3em]">CRYSTAL BEAUTY</p>
            <p className="mt-1 text-[10px] tracking-widest">
              YOUR BEAUTY DESTINATION
            </p>
          </div>
        </div>
      </section>

      {/* ======================================
          BRAND INTRODUCTION
      ====================================== */}

      <section className="max-w-5xl px-5 py-20 mx-auto text-center sm:py-24">

        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="h-px w-10 bg-[#B88978]" />
          <span className="text-xs font-semibold tracking-[0.3em] text-[#9A765F]">
            WELCOME TO CRYSTAL BEAUTY
          </span>
          <span className="h-px w-10 bg-[#B88978]" />
        </div>

        <h2 className="text-3xl font-light leading-snug text-[#3D302C] sm:text-4xl lg:text-5xl">
          Beauty is not about perfection.
          <span className="mt-2 block font-semibold text-[#B88978]">
            It's about feeling confident.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#806B62] sm:text-base">
          At Crystal Beauty, we believe every skincare routine should be
          a moment of care and confidence. Discover products that help
          you celebrate your natural beauty, one day at a time.
        </p>
      </section>

      {/* ======================================
          BEAUTY CAROUSEL
      ====================================== */}

      <section className="bg-[#E8DAD2]/50 py-14 sm:py-20">

        <div className="mx-auto max-w-[1450px] px-4 sm:px-8">

          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-[#9A765F]">
              A MOMENT FOR YOURSELF
            </p>

            <h2 className="text-3xl font-semibold text-[#3D302C] sm:text-4xl">
              Discover the Beauty of Care
            </h2>

            <p className="mt-3 text-sm text-[#806B62]">
              Make every day a little more beautiful.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl bg-[#F8F3EF] shadow-sm">
            <Carousel
              slideInterval={5000}
              pauseOnHover
              className="h-[550px] sm:h-[480px] lg:h-[460px]"
            >
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className="flex flex-col h-full lg:flex-row"
                >
                  <div className="overflow-hidden h-1/2 lg:h-full lg:w-1/2">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div className="flex flex-col justify-center px-6 py-6 h-1/2 sm:px-12 lg:h-full lg:w-1/2 lg:px-16">

                    <p className="mb-4 text-[10px] font-semibold tracking-[0.3em] text-[#B88978] sm:text-xs">
                      {slide.subtitle}
                    </p>

                    <h2 className="text-3xl font-light leading-tight text-[#3D302C] sm:text-4xl">
                      {slide.title}
                      <span className="mt-1 block font-semibold text-[#B88978]">
                        {slide.highlight}
                      </span>
                    </h2>

                    <p className="mt-5 max-w-md text-sm leading-7 text-[#806B62]">
                      {slide.description}
                    </p>

                    <button
                      onClick={() => navigate("/products")}
                      className="mt-6 flex w-fit items-center gap-3 text-sm font-semibold tracking-wide text-[#9A765F] transition-colors hover:text-[#B88978]"
                    >
                      EXPLORE PRODUCTS
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      {/* ======================================
          LATEST PRODUCTS
      ====================================== */}

      <section className="mx-auto w-full max-w-[1500px] px-4 py-20 sm:px-8 lg:py-24">

        <div className="flex flex-col items-center justify-between gap-5 mb-12 text-center sm:flex-row sm:text-left">

          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-[#9A765F]">
              SELECTED WITH LOVE
            </p>

            <h2 className="text-3xl font-semibold text-[#3D302C] sm:text-4xl">
              Our Latest Products
            </h2>

            <p className="mt-3 text-sm text-[#806B62]">
              Find your new favourites and make your routine special.
            </p>
          </div>

          <button
            onClick={() => navigate("/products")}
            className="group flex items-center gap-3 rounded-full border border-[#B88978] px-6 py-3 text-sm font-semibold text-[#9A765F] transition-all duration-300 hover:bg-[#B88978] hover:text-white"
          >
            VIEW ALL PRODUCTS
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        {loadingStatus === "loaded" && products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <Productcard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        ) : loadingStatus === "loading" ? (
          <div className="flex min-h-[280px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#E8DAD2] border-t-[#B88978]" />
          </div>
        ) : loadingStatus === "error" ? (
          <div className="rounded-2xl border border-[#E8DAD2] bg-white px-5 py-16 text-center">
            <p className="font-medium text-[#806B62]">
              We couldn't load our products right now.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-full bg-[#B88978] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A765F]"
            >
              TRY AGAIN
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E8DAD2] bg-white px-5 py-16 text-center">
            <p className="text-[#806B62]">
              New beauty favourites are coming soon.
            </p>
          </div>
        )}
      </section>

      {/* ======================================
          BRAND VALUES
      ====================================== */}

      <section className="border-y border-[#E8DAD2] bg-white py-16 sm:py-20">

        <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-12 px-6 text-center sm:grid-cols-3 sm:gap-8">

          <div className="flex flex-col items-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978]">
              <Sparkles size={27} />
            </div>
            <h3 className="text-lg font-semibold text-[#3D302C]">
              Beauty Essentials
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-7 text-[#806B62]">
              Discover products selected to complement your everyday beauty routine.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978]">
              <Heart size={27} />
            </div>
            <h3 className="text-lg font-semibold text-[#3D302C]">
              Care with Love
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-7 text-[#806B62]">
              We believe self-care should be a beautiful part of your everyday life.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978]">
              <Leaf size={27} />
            </div>
            <h3 className="text-lg font-semibold text-[#3D302C]">
              Feel Confident
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-7 text-[#806B62]">
              Celebrate your natural beauty and feel confident in your own skin.
            </p>
          </div>

        </div>
      </section>

      {/* ======================================
          FINAL CALL TO ACTION
      ====================================== */}

      <section className="px-4 py-20 sm:px-8 sm:py-24">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-[#3D302C] px-6 py-16 text-center sm:px-12 sm:py-20">

          <div className="absolute w-64 h-64 border rounded-full -left-20 -top-20 border-white/10" />
          <div className="absolute border rounded-full -bottom-28 -right-16 h-80 w-80 border-white/10" />

          <div className="relative z-10">
            <Sparkles
              size={28}
              className="mx-auto mb-6 text-[#D7B89D]"
            />

            <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-[#D7B89D]">
              YOUR BEAUTY JOURNEY STARTS HERE
            </p>

            <h2 className="text-3xl font-light leading-snug text-white sm:text-5xl">
              Make Time for
              <span className="mt-2 block font-semibold text-[#E8DAD2]">
                Yourself.
              </span>
            </h2>

            <p className="max-w-lg mx-auto mt-5 text-sm leading-7 text-white/70">
              Explore our collection and find the little things that
              make you feel beautiful every day.
            </p>

            <button
              onClick={() => navigate("/products")}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#B88978] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#D0A391] hover:shadow-lg"
            >
              SHOP NOW
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
