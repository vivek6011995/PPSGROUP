"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export type BlogArticle = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  dateDay: string;
  dateMonth: string;
  readTime: string;
  author: string;
  authorImage: string;
  image: string;
  commentsLabel: string;
  body: string[];
  tags: string[];
  gallery: string[];
  quote?: { text: string; author: string };
};

type SwiperInstance = {
  destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
};

type SwiperConstructor = new (
  element: HTMLElement,
  options: Record<string, unknown>,
) => SwiperInstance;

export default function HomeBlogSection({
  articles,
}: {
  articles: BlogArticle[];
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
          1300: { slidesPerView: 3 },
        },
        navigation: {
          prevEl: slider.parentElement?.querySelector(".slider-prev"),
          nextEl: slider.parentElement?.querySelector(".slider-next"),
        },
        observer: true,
        observeParents: true,
      });
    };

    initialize();
    window.addEventListener("legacy-assets-ready", initialize);

    return () => {
      window.removeEventListener("legacy-assets-ready", initialize);
      instance?.destroy(true, true);
    };
  }, [articles.length]);

  if (articles.length === 0) return null;

  return (
    <section className="space overflow-hidden" id="blog-sec">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7">
            <div className="title-area text-center">
              <p className="sub-title text-anime-style-2">
                <span className="double-line" /> Latest News
              </p>
              <h2 className="sec-title text-anime-style-3">Helpful Real Estate Articles</h2>
            </div>
          </div>
        </div>
        <div className="slider-area">
          <div
            className="swiper th-slider has-shadow"
            id="blogSlider1"
            ref={sliderRef}
            data-react-slider="true"
          >
            <div className="swiper-wrapper">
              {articles.map((article) => (
                <div className="swiper-slide" key={article.slug}>
                  <article className="blog-card style-2">
                    <div className="blog-img">
                      <Link href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}>
                        <Image
                          src={article.image}
                          alt={article.title}
                          width={640}
                          height={440}
                          sizes="(max-width: 767px) 100vw, (max-width: 1299px) 50vw, 33vw"
                        />
                      </Link>
                      <div className="date">
                        <Link
                          href={`/blog/${article.slug}`}
                          aria-label={`${article.date}, read ${article.title}`}
                        >
                          <span>{article.dateDay}</span>
                          <span>{article.dateMonth}</span>
                        </Link>
                      </div>
                    </div>
                    <div className="blog-content">
                      <div className="blog-meta">
                        <span>
                          <i className="fa-solid fa-user" aria-hidden="true" />
                          {article.author}
                        </span>
                        <span>
                          <i className="fa-solid fa-comments" aria-hidden="true" />
                          {article.commentsLabel}
                        </span>
                      </div>
                      <h3 className="box-title">
                        <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="box-text">{article.excerpt}</p>
                      <Link
                        href={`/blog/${article.slug}`}
                        className="th-btn pill style3"
                        aria-label={`Read ${article.title}`}
                      >
                        Read {article.category} article
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="slider-arrow slider-prev"
            aria-label="Previous blog article"
          >
            <i className="far fa-arrow-left" />
          </button>
          <button
            type="button"
            className="slider-arrow slider-next"
            aria-label="Next blog article"
          >
            <i className="far fa-arrow-right" />
          </button>
        </div>
      </div>
    </section>
  );
}