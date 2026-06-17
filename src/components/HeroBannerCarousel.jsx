import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// Import the local banner images
import { bannerImages } from "../data/bannerImages";

export default function HeroBannerCarousel({ images = bannerImages }) {
  // If no images exist, fallback to an empty section or placeholder.
  if (!images || images.length === 0) {
    return <section className="banner" style={{ width: "100%", height: "250px", background: "#f5f5f5" }} />;
  }

  return (
    <section className="banner" style={{ width: "100%", background: "#faf9f9" }}>
      <div 
        className="banner-wrapper" 
        style={{ position: "relative", width: "100%" }}
      >
        <Swiper
          modules={[Autoplay, Pagination, A11y]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          loop={true}
          style={{ width: "100%", height: "100%" }}
          a11y={{
            prevSlideMessage: "Previous slide",
            nextSlideMessage: "Next slide",
          }}
        >
          {images.map((src, index) => (
            <SwiperSlide key={index} style={{ height: "100%" }}>
              <img
                src={(() => {
                  let url = typeof src === 'string' ? src : (src.imageUrl || src.bannerImage || src.image_url || src.image || "");
                  if (!url) return bannerImages[index % bannerImages.length];
                  if (typeof url === 'string' && url.startsWith('/')) {
                    return process.env.PUBLIC_URL ? process.env.PUBLIC_URL + url : url;
                  }
                  return url;
                })()}
                alt={`Promotion Banner ${index + 1}`}
                // First image loaded eagerly to prevent Layout Shift (LCP). Others lazy loaded.
                loading={index === 0 ? "eager" : "lazy"}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
