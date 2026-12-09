"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

type SwiperInstance = {
  destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
};

type SwiperConstructor = new (
  element: HTMLElement,
  options: Record<string, unknown>,
) => SwiperInstance;

export type WhyChooseUsItem = {
  title: string;
  description: string;
  actionLabel: string;
  href: string;
  icon: string;
};

export default function WhyChooseUsSection({
  items,
}: {
  items: WhyChooseUsItem[];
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
        spaceBetween: 24,
        autoHeight: true,
        breakpoints: {
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
          1400: { slidesPerView: 4 },
        },
        pagination: {
          el: slider.querySelector(".slider-pagination"),
          clickable: true,
        },
        observer: true,
        observeParents: true,
        updateOnWindowResize: true,
      });
    };

    initialize();
    window.addEventListener("legacy-assets-ready", initialize);

    return () => {
      window.removeEventListener("legacy-assets-ready", initialize);
      instance?.destroy(true, true);
    };
  }, [items.length]);

  return (
    <section
      className="why-sec-2 bg-smoke space"
      id="why-sec"
      style={{ backgroundImage: "url('/assets/img/shape/what-we-do-3-bg.png')" }}
    >
      <div className="container">
        <div className="row justify-content-lg-between gy-4 text-center text-lg-start justify-content-center align-items-center mb-40">
          <div className="col-lg-7">
            <div className="title-area text-left mb-2">
              <p className="sub-title text-anime-style-2">
                <span className="double-line" /> What We Do
              </p>
              <h2 className="sec-title text-anime-style-3">
                See how PPS can help
              </h2>
            </div>
          </div>
          <div className="col-lg-auto text-center text-lg-start">
            <Link
              className="th-btn style3 radius fadeinup wow"
              href="/services"
            >
              View All Services
            </Link>
          </div>
        </div>
        <div className="slider-area">
          <div
            className="swiper th-slider has-shadow"
            id="whyChooseUsSlider"
            ref={sliderRef}
            data-react-slider="true"
            data-slider-options='{"breakpoints":{"0":{"slidesPerView":1},"576":{"slidesPerView":1},"768":{"slidesPerView":2},"992":{"slidesPerView":2},"1200":{"slidesPerView":3},"1400":{"slidesPerView":4}},"autoHeight":true}'
          >
            <div className="swiper-wrapper">
              {items.map((item, index) => (
                <div className="swiper-slide" key={item.title}>
                  <div
                    className="why-card-1 style-2 style-3"
                    style={{ backgroundImage: "url('/assets/img/shape/why-3-bg.png')" }}
                  >
                    <h4 className="count">
                      {String(index + 1).padStart(2, "0")}
                    </h4>
                    <div className="why-card-1__icon">
                      <Image src={item.icon} alt="" width={48} height={48} />
                    </div>
                    <div className="why-card-1__content">
                      <h3 className="box-title">{item.title}</h3>
                      <p className="box-text">{item.description}</p>
                    </div>
                    <div className="why-card-1__bottom">
                      <Link
                        className="th-btn style3 radius bg-white"
                        href={item.href}
                      >
                        {item.actionLabel}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="slider-pagination style-2 mt-5" />
          </div>
        </div>
      </div>
    </section>
  );
}