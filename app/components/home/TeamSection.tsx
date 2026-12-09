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

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  contactHref: string;
};

export default function TeamSection({ members }: { members: TeamMember[] }) {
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
        spaceBetween: 24,
        breakpoints: {
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
          1400: { slidesPerView: 4 },
        },
        navigation: {
          prevEl: slider.parentElement?.querySelector(".slider-prev"),
          nextEl: slider.parentElement?.querySelector(".slider-next"),
        },
      });
    };

    initializeSlider();
    window.addEventListener("legacy-assets-ready", initializeSlider);

    return () => {
      window.removeEventListener("legacy-assets-ready", initializeSlider);
      ownedInstance?.destroy(true, true);
    };
  }, []);

  return (
    <section className="team-area-1 space overflow-hidden">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7">
            <div className="title-area text-center mt-1">
              <p className="sub-title text-anime-style-2">
                <span className="double-line" /> Team Members
              </p>
              <h2 className="sec-title text-anime-style-3">Meet Our PPS Team</h2>
            </div>
          </div>
        </div>
        <div className="slider-area mb-20">
          <div
            className="swiper th-slider has-shadow"
            id="teamSlider1"
            ref={sliderRef}
            data-react-slider="true"
          >
            <div className="swiper-wrapper">
              {members.map((member) => (
                <div className="swiper-slide" key={member.name}>
                  <article className="team-card style3">
                    <div className="team-img">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={400}
                        height={480}
                        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw"
                      />
                    </div>
                    <div className="team-content">
                      <div className="left-contet">
                        <h3 className="box-title">{member.name}</h3>
                        <span className="team-desig">{member.role}</span>
                      </div>
                      <div className="team-social">
                        <div className="th-social">
                          <Link href={member.contactHref} aria-label={`Contact ${member.name}`}>
                            <i className="fa-solid fa-envelope" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            data-slider-prev="#teamSlider1"
            className="slider-arrow slider-prev"
            aria-label="Previous team member"
          >
            <i className="far fa-arrow-left" />
          </button>
          <button
            type="button"
            data-slider-next="#teamSlider1"
            className="slider-arrow slider-next"
            aria-label="Next team member"
          >
            <i className="far fa-arrow-right" />
          </button>
        </div>
      </div>
    </section>
  );
}