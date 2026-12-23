import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import {
  FaLeaf,
  FaHeart,
  FaStar,
  FaArrowRight,
  FaQuoteLeft,
  FaSpa,
  FaGem,
} from "react-icons/fa";

import banner from "../assets/images/aboutbanner.jpg";
import team1 from "../assets/images/homepage2.avif";
import team2 from "../assets/images/homepage3.jpg";
import team3 from "../assets/images/homepage4.avif";

const teamMembers = [
  {
    image: team1,
    name: "Dr. Nadeesha Perera",
    role: "Lead Dermatologist",
    description:
      "With over 10 years of experience in clinical dermatology, Dr. Nadeesha leads our skincare treatments with a perfect blend of science and compassion. She ensures every client receives a customized solution.",
  },
  {
    image: team2,
    name: "Shanali Fernando",
    role: "Beauty Consultant",
    description:
      "Shanali specializes in beauty consultations and product recommendations. Her passion for skincare helps our clients discover the right products and feel confident in their beauty journey.",
  },
  {
    image: team3,
    name: "Kalum Jayasuriya",
    role: "Operations Manager",
    description:
      "Kalum manages our clinic operations across Colombo and Kandy. His dedication to customer experience and quality assurance keeps Crystal Beauty running smoothly.",
  },
];

export default function About() {
  return (
    <main className="w-full overflow-hidden bg-[#F8F3EF] text-[#3D302C]">

      {/* ================= HERO SECTION ================= */}
      <section className="relative mx-auto h-[65vh] min-h-[450px] max-h-[750px] w-full overflow-hidden lg:h-[78vh]">

        <img
          src={banner}
          alt="Crystal Beauty skincare"
          className="absolute inset-0 object-cover w-full h-full"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#211713]/75 via-[#211713]/35 to-transparent" />

        <div className="relative z-10 flex items-center h-full px-6 mx-auto max-w-7xl sm:px-10 lg:px-16">

          <div className="max-w-2xl">

            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-[#E8C9B4] sm:text-sm">
              The Art of Natural Beauty
            </p>

            <h1 className="text-4xl font-light leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Beauty begins
              <br />
              with <span className="font-serif italic text-[#E8C9B4]">care.</span>
            </h1>

            <div className="my-7 h-[2px] w-20 bg-[#C6A47D]" />

            <p className="max-w-xl text-sm leading-8 text-white/85 sm:text-base">
              At Crystal Beauty, we believe skincare is more than a routine.
              It is a moment of self-care, confidence, and appreciation for
              your natural beauty.
            </p>

            <a
              href="#our-story"
              className="mt-8 inline-flex items-center gap-3 border border-[#E8C9B4] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-[#E8C9B4] hover:text-[#3D302C]"
            >
              Discover Our Story
              <FaArrowRight />
            </a>

          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#B88978] via-[#E8DAD2] to-[#9A765F]" />
      </section>


      {/* ================= BRAND INTRODUCTION ================= */}
      <section
        id="our-story"
        className="grid items-center gap-12 px-6 py-20 mx-auto max-w-7xl sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-28"
      >

        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#B88978]">
            Welcome to Crystal Beauty
          </p>

          <h2 className="text-3xl font-light leading-snug sm:text-4xl lg:text-5xl">
            A little care.
            <br />
            A little confidence.
            <br />
            <span className="font-serif italic text-[#B88978]">
              A beautiful you.
            </span>
          </h2>

          <div className="my-7 h-[2px] w-16 bg-[#C6A47D]" />

          <p className="text-sm leading-8 text-[#806B62] sm:text-base">
            At Crystal Beauty, we believe true beauty comes from confidence
            and care. Our team of beauty professionals is passionate about
            helping you discover skincare solutions that suit your needs.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#806B62] sm:text-base">
            Through premium products, personalized consultations, and a
            commitment to quality, we aim to make healthy, glowing skin
            accessible to everyone. With branches in Colombo and Kandy,
            we bring beauty and care closer to you.
          </p>

          <div className="flex items-center gap-4 mt-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8DAD2] text-[#9A765F]">
              <FaHeart size={19} />
            </div>

            <div>
              <p className="font-serif text-lg italic text-[#9A765F]">
                Beauty with purpose
              </p>
              <p className="text-xs text-[#9A8176]">
                Confidence in every detail
              </p>
            </div>
          </div>
        </div>

        <div className="relative w-full max-w-lg mx-auto">

          <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border border-[#C6A47D]/50 sm:-right-6 sm:-top-6" />

          <img
            src={banner}
            alt="Crystal Beauty experience"
            className="relative z-10 h-[350px] w-full rounded-2xl object-cover shadow-xl sm:h-[480px]"
          />

          <div className="absolute z-20 px-6 py-5 bg-white shadow-lg -bottom-6 -left-3 rounded-xl sm:-left-8">
            <p className="font-serif text-2xl italic text-[#B88978]">
              Your beauty,
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#806B62]">
              Our passion
            </p>
          </div>

        </div>
      </section>


      {/* ================= VALUES SECTION ================= */}
      <section className="bg-[#EFE4DE] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#B88978]">
              What We Believe
            </p>

            <h2 className="text-3xl font-light text-[#3D302C] sm:text-4xl">
              Our Purpose & Direction
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#806B62]">
              Everything we do is guided by our commitment to quality,
              confidence, and the beauty of self-care.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">

            {/* Mission */}
            <div className="p-8 transition duration-500 bg-white border shadow-sm group rounded-2xl border-white/70 hover:-translate-y-2 hover:shadow-xl sm:p-10">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978] transition group-hover:bg-[#B88978] group-hover:text-white">
                <FaLeaf size={23} />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#B88978]">
                Our Mission
              </p>

              <h3 className="mb-5 font-serif text-3xl text-[#3D302C]">
                Care that makes a difference.
              </h3>

              <p className="text-sm leading-8 text-[#806B62]">
                To enhance the natural beauty of our clients through
                innovative skincare treatments, quality products, and
                professional expertise. We aim to make every beauty
                experience personal, comfortable, and meaningful.
              </p>

              <div className="mt-8 h-[2px] w-12 bg-[#C6A47D] transition-all duration-500 group-hover:w-24" />

            </div>

            {/* Vision */}
            <div className="p-8 transition duration-500 bg-white border shadow-sm group rounded-2xl border-white/70 hover:-translate-y-2 hover:shadow-xl sm:p-10">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978] transition group-hover:bg-[#B88978] group-hover:text-white">
                <FaGem size={23} />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#B88978]">
                Our Vision
              </p>

              <h3 className="mb-5 font-serif text-3xl text-[#3D302C]">
                Beauty you can trust.
              </h3>

              <p className="text-sm leading-8 text-[#806B62]">
                To be one of the most trusted skincare and beauty brands
                in Sri Lanka, recognized for our integrity, quality,
                customer care, and commitment to helping people feel
                confident in their natural beauty.
              </p>

              <div className="mt-8 h-[2px] w-12 bg-[#C6A47D] transition-all duration-500 group-hover:w-24" />

            </div>

          </div>
        </div>
      </section>


      {/* ================= OUR VALUES ================= */}
      <section className="px-6 py-20 bg-white sm:px-10 lg:px-16">

        <div className="mx-auto max-w-7xl">

          <div className="text-center mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#B88978]">
              The Crystal Beauty Difference
            </p>

            <h2 className="text-3xl font-light sm:text-4xl">
              The values behind our beauty
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                icon: <FaHeart />,
                title: "Personal Care",
                text: "Every customer deserves attention, understanding, and personalized care.",
              },
              {
                icon: <FaStar />,
                title: "Quality First",
                text: "We focus on quality products and carefully selected beauty solutions.",
              },
              {
                icon: <FaLeaf />,
                title: "Natural Beauty",
                text: "We celebrate individuality and encourage confidence in your natural beauty.",
              },
              {
                icon: <FaSpa />,
                title: "Wellness",
                text: "We believe self-care should be an enjoyable and uplifting experience.",
              },
            ].map((value, index) => (
              <div key={index} className="text-center">

                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F3EF] text-2xl text-[#B88978]">
                  {value.icon}
                </div>

                <h3 className="mb-3 font-serif text-xl text-[#3D302C]">
                  {value.title}
                </h3>

                <p className="text-sm leading-7 text-[#806B62]">
                  {value.text}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* ================= TEAM SECTION ================= */}
      <section className="bg-[#F8F3EF] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center mb-14">

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#B88978]">
              The People Behind the Care
            </p>

            <h2 className="text-3xl font-light text-[#3D302C] sm:text-4xl">
              Meet Our Team
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#806B62]">
              Dedicated professionals who bring knowledge, passion,
              and care to every Crystal Beauty experience.
            </p>

            <div className="mx-auto mt-6 h-[2px] w-16 bg-[#C6A47D]" />

          </div>

          <Swiper
            modules={[Autoplay]}
            spaceBetween={25}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
          >

            {teamMembers.map((member, index) => (
              <SwiperSlide key={index} className="h-auto pb-5">

                <div className="group h-full overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl">

                  <div className="relative h-[300px] overflow-hidden sm:h-[320px]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="object-cover w-full h-full transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#3D302C]/30 to-transparent opacity-60" />
                  </div>

                  <div className="text-center p-7">

                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#B88978]">
                      {member.role}
                    </p>

                    <h3 className="font-serif text-xl text-[#3D302C]">
                      {member.name}
                    </h3>

                    <div className="mx-auto my-4 h-[2px] w-10 bg-[#C6A47D]" />

                    <p className="text-sm leading-7 text-[#806B62]">
                      {member.description}
                    </p>

                  </div>
                </div>

              </SwiperSlide>
            ))}

          </Swiper>
        </div>
      </section>


      {/* ================= FINAL BRAND MESSAGE ================= */}
      <section className="relative overflow-hidden bg-[#3D302C] px-6 py-20 text-center sm:px-10 lg:py-28">

        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-[#C6A47D]/20" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-[#C6A47D]/20" />

        <div className="relative z-10 max-w-3xl mx-auto">

          <FaQuoteLeft className="mx-auto mb-7 text-3xl text-[#C6A47D]" />

          <p className="font-serif text-3xl font-light leading-relaxed text-white sm:text-4xl lg:text-5xl">
            "Feel beautiful.
            <span className="italic text-[#E8C9B4]">
              {" "}Feel confident.
            </span>
            Be yourself."
          </p>

          <p className="max-w-lg mx-auto text-sm leading-7 mt-7 text-white/65">
            Your beauty journey deserves care, quality, and attention.
            Let Crystal Beauty be part of it.
          </p>

          <div className="mx-auto mt-9 h-[2px] w-16 bg-[#C6A47D]" />

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#E8C9B4]">
            CRYSTAL BEAUTY
          </p>

        </div>
      </section>

    </main>
  );
}
