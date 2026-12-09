"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

type SwiperInstance = {
  destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
};

declare global {
  interface Window {
    Swiper?: new (element: HTMLElement, options: Record<string, unknown>) => SwiperInstance;
  }
}

export type BannerSlide = {
  title: string;
  highlight: string;
  image: string;
};

type BannerProps = {
  slides: BannerSlide[];
  actionLabel: string;
  actionHref: string;
  sliderId: string;
  className?: string;
  titleLevel?: "h1" | "h2";
};

export default function Banner({
  slides,
  actionLabel,
  actionHref,
  sliderId,
  className = "",
  titleLevel = "h1",
}: BannerProps) {
  const Heading = titleLevel;
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let ownedInstance: SwiperInstance | null = null;

    const initializeSlider = () => {
      const SwiperConstructor = window.Swiper;
      if (!SwiperConstructor || (slider as HTMLDivElement & { swiper?: SwiperInstance }).swiper) return;

      ownedInstance = new SwiperConstructor(slider, {
        slidesPerView: 1,
        effect: "fade",
        fadeEffect: { crossFade: true },
        loop: slides.length > 1,
        autoplay: slides.length > 1
          ? { delay: 6000, disableOnInteraction: false }
          : false,
        navigation: slides.length > 1
          ? {
              nextEl: slider.querySelector(".slider-next"),
              prevEl: slider.querySelector(".slider-prev"),
            }
          : undefined,
        pagination: slides.length > 1
          ? {
              el: slider.querySelector(".slider-pagination"),
              clickable: true,
            }
          : undefined,
      });
    };

    initializeSlider();
    window.addEventListener("legacy-assets-ready", initializeSlider);

    return () => {
      window.removeEventListener("legacy-assets-ready", initializeSlider);
      ownedInstance?.destroy(true, true);
    };
  }, [sliderId, slides.length]);

  return (
    <section className={`th-hero-wrapper hero-1 ${className}`}>
      <div
        className="swiper th-slider"
        ref={sliderRef}
        id={sliderId}
        data-react-slider="true"
        data-slider-options='{"effect":"fade","loop":true,"autoplay":{"delay":6000},"autoHeight":false}'
      >
        <div className="swiper-wrapper">
          {slides.map((slide, index) => (
            <div className="swiper-slide" key={`${slide.image}-${index}`}>
              <div
                className="hero-inner hero-style1"
                style={{ backgroundImage: `url("${slide.image}")` }}
              >
                <div className="container">
                  <div className="row gy-50 gx-40 align-items-center">
                    <div className="col-xxl-7 col-xl-7 col-lg-8">
                      <div className="hero-1-content pe-xl-4">
                        <Heading className="hero-title" data-ani="slideinup" data-ani-delay="0.2s">
                          {slide.title} <span className="title2 text-theme">{slide.highlight}</span>
                        </Heading>
                        <div className="btn-group justify-content-center" data-ani="slideinup" data-ani-delay="0.4s">
                          <Link href={actionHref} className="th-btn style2 pill">
                            {actionLabel}
                          </Link>
                        </div>
                        <div className="trust-content" data-ani="slideinup" data-ani-delay="0.6s">
                          <div className="icon">
                            <Image src="/assets/img/icon/star-icon.svg" alt="" width={28} height={28} />
                          </div>
                          <h4 className="box-title">Trusted by our clients</h4>
                        </div>
                        <div className="bottom" data-ani="slideinup" data-ani-delay="0.8s">
                          <div className="avatar">
                            <Image
                              src="/assets/img/hero/heror-1-avator-group.png"
                              alt="PPS Group clients"
                              width={150}
                              height={55}
                            />
                          </div>
                          <div className="content">
                            <div className="th-social" aria-label="Five star rating">
                              {Array.from({ length: 5 }, (_, star) => (
                                <span aria-hidden="true" key={star}>★</span>
                              ))}
                            </div>
                            <h4 className="review-title">
                              <span className="number">19k+</span> clients
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {slides.length > 1 ? (
          <>
            <div className="slider-pagination" />
            <div className="slider-pagination-wrapper">
              <button type="button" className="slider-arrow default slider-prev style-2" aria-label="Previous slide">
                Prev
              </button>
              <div className="slider-pagination2" />
              <div className="line" />
              <button type="button" className="slider-arrow default slider-next style-2" aria-label="Next slide">
                Next
              </button>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
