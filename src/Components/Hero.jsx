import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

const Hero = () => {
  const images = [
    "/images/sofa.jpg",
    "/images/chair.jpg",
    "/images/table.avif",
    "/images/bed.avif",
  ];

  return (
    <section className="bg-green-900 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Content */}
        <div className="text-white">
          <h1 className="text-5xl font-bold mb-6">
            Modern Furniture For Every Space
          </h1>

          <p className="text-lg mb-6 text-gray-200">
            Discover premium furniture crafted with quality materials and
            timeless designs for your home and office.
          </p>

          <div className="flex gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-lg font-medium">
              Shop Now
            </button>

            <button className="border border-white px-6 py-3 rounded-lg">
              Learn More
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                <img
                  src={img}
                  alt=""
                  className="rounded-3xl shadow-2xl w-full h-[550px] object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Decorative Blur */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-400/30 blur-3xl rounded-full"></div>
        </div>

      </div>
    </section>
  );
};

export default Hero;