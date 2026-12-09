"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: string;
  avatar: string;
  logo: string;
};

type SwiperInstance = {
  destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
  autoplay?: {
    start: () => void;
  };
};

type SwiperConstructor = new (
  element: HTMLElement,
  options: Record<string, unknown>,
) => SwiperInstance;

export default function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let instance: SwiperInstance | null = null;
    const initialize = () => {
      const Swiper = (window as Window & { Swiper?: SwiperConstructor }).Swiper;
      if (!Swiper || (slider as HTMLDivElement & { swiper?: SwiperInstance }).swiper) return;

      instance = new Swiper(slider, {
        slidesPerView: 1,
        initialSlide: 0,
        centeredSlides: false,
        spaceBetween: 24,
        loop: true,
        rewind: true,
        autoplay: {
          delay: 6000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
          waitForTransition: true,
        },
        speed: 800,
        pagination: {
          el: slider.querySelector(".slider-pagination"),
          type: "progressbar",
        },
        navigation: {
          prevEl: slider.querySelector(".testimonials-prev"),
          nextEl: slider.querySelector(".testimonials-next"),
        },
        breakpoints: {
          992: { slidesPerView: 2 },
          1300: { slidesPerView: 2.6 },
          1500: { slidesPerView: 3.6 },
        },
        observer: true,
        observeParents: true,
      });
      instance.autoplay?.start();
    };

    initialize();
    window.addEventListener("legacy-assets-ready", initialize);

    return () => {
      window.removeEventListener("legacy-assets-ready", initialize);
      instance?.destroy(true, true);
    };
  }, [testimonials.length]);

  return (
    <section
      className="testi-card-area-1 bg-smoke space overflow-hidden"
      data-bg-src="/assets/img/bg/property-values-bg-shape.png"
    >
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-xl-7">
            <div className="title-area text-center">
              <p className="sub-title text-anime-style-2">
                <span className="double-line" /> Testimonials
              </p>
              <h2 className="sec-title text-anime-style-3">What Our Clients Say</h2>
            </div>
          </div>
        </div>
        <div className="row gy-4 justify-content-center">
          <div className="testi-card-slide">
            <div
              className="swiper has-shadow th-slider"
              id="testiSlide1"
              ref={sliderRef}
              data-react-slider="true"
            >
              <div className="swiper-wrapper">
                {testimonials.map((testimonial) => (
                  <div className="swiper-slide" key={testimonial.name}>
                    <article className="testi-block" dir="ltr">
                      <div className="top-wrap">
                        <div className="quote">
                          <Image src="/assets/img/icon/quote.svg" alt="" width={32} height={32} />
                        </div>
                        <div className="logo">
                          <Image src={testimonial.logo} alt="" width={100} height={36} />
                        </div>
                      </div>
                      <div className="testi-content">
                        <p className="box-text">“{testimonial.quote}”</p>
                      </div>
                      <div className="bottom-wrap">
                        <div className="content">
                          <h3 className="box-title">{testimonial.name}</h3>
                          <p className="text">{testimonial.role}</p>
                        </div>
                        <div className="team-img">
                          <Image
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            width={72}
                            height={72}
                          />
                          <div className="box-review">
                            <i className="fa-sharp fa-solid fa-star" aria-hidden="true" />
                            <div className="rating"><span>{testimonial.rating}</span></div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
              <div className="slider-controller container-width">
                <button type="button" className="slider-arrow default slider-prev testimonials-prev" aria-label="Previous testimonial">
                  <i className="far fa-arrow-left" />
                </button>
                <div className="slider-pagination" />
                <button type="button" className="slider-arrow default slider-next testimonials-next" aria-label="Next testimonial">
                  <i className="far fa-arrow-right" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}