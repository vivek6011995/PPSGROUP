"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type PropertyFilter = {
  label: string;
  className: string;
};

export type ListingProperties = {
  title: string;
  location: string;
  price: string;
  status: string;
  category: string;
  bedrooms: number;
  bathrooms?: number;
  areaSqFt: number;
  images: string[];
};

export default function ListingPropertiesSection({
  filters,
  properties,
}: {
  filters: PropertyFilter[];
  properties: ListingProperties[];
}) {
  const [activeFilter, setActiveFilter] = useState("*");
  const visibleProperties =
    activeFilter === "*"
      ? properties
      : properties.filter((property) => property.category === activeFilter);

  return (
    <section className="popular-sec-1 space">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-12">
            <div className="title-area text-center mb-2">
              <p className="sub-title mt-2 text-anime-style-2">
                <span className="double-line" /> Popular Properties
              </p>
              <h2 className="sec-title mb-4 text-anime-style-3">
                Properties to explore
              </h2>
              <div className="filter-menu style-2 indicator-active mt-2 justify-content-center fadeinup wow">
                <button
                  aria-pressed={activeFilter === "*"}
                  className={`th-btn tab-btn${activeFilter === "*" ? " active" : ""}`}
                  onClick={() => setActiveFilter("*")}
                  type="button"
                >
                  View All
                </button>
                {filters.map((filter) => (
                  <button
                    aria-pressed={activeFilter === filter.className}
                    className={`th-btn tab-btn${activeFilter === filter.className ? " active" : ""}`}
                    key={filter.className}
                    onClick={() => setActiveFilter(filter.className)}
                    type="button"
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="row gy-30 justify-content-center">
          {visibleProperties.map((property) => (
            <div
              className="col-xxl-3 col-xl-4 col-lg-6 col-md-6"
              key={property.title}
            >
              <article className="popular-list-1">
                <div className="thumb-wrapper">
                  <div
                    className="th-slider"
                    data-slider-options='{"loop":false,"autoplay":false,"autoHeight":true,"effect":"fade"}'
                  >
                    <div className="swiper-wrapper">
                      {property.images.map((image) => (
                        <div className="swiper-slide" key={image}>
                          <a className="popular-popup-image" href={image}>
                            <Image
                              src={image}
                              alt={property.title}
                              width={640}
                              height={480}
                              sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw"
                            />
                          </a>
                        </div>
                      ))}
                    </div>
                    {property.images.length > 1 ? (
                      <div className="icon-wrap">
                        <button
                          className="slider-arrow slider-prev"
                          type="button"
                          aria-label={`Previous image of ${property.title}`}
                        >
                          <i className="far fa-arrow-left" />
                        </button>
                        <button
                          className="slider-arrow slider-next"
                          type="button"
                          aria-label={`Next image of ${property.title}`}
                        >
                          <i className="far fa-arrow-right" />
                        </button>
                      </div>
                    ) : null}
                  </div>
                  <div className="popular-badge">
                    <Image
                      src="/assets/img/icon/sell_rent_icon.svg"
                      alt=""
                      width={20}
                      height={20}
                    />
                    <p>{property.status}</p>
                  </div>
                </div>
                <div className="property-content">
                  <div className="media-body">
                    <h3 className="box-title">{property.title}</h3>
                    <div className="box-text">
                      <span className="icon">
                        <Image
                          src="/assets/img/icon/popular-location.svg"
                          alt=""
                          width={16}
                          height={16}
                        />
                      </span>
                      {property.location}
                    </div>
                  </div>
                  <ul className="property-featured">
                    <li>
                      <span className="icon">
                        <Image
                          src="/assets/img/icon/bed.svg"
                          alt=""
                          width={16}
                          height={16}
                        />
                      </span>
                      Beds {property.bedrooms}
                    </li>
                    {property.bathrooms !== undefined ? (
                      <li>
                        <span className="icon">
                          <Image
                            src="/assets/img/icon/bath.svg"
                            alt=""
                            width={16}
                            height={16}
                          />
                        </span>
                        Baths {property.bathrooms}
                      </li>
                    ) : null}
                    <li>
                      <span className="icon">
                        <Image
                          src="/assets/img/icon/sqft.svg"
                          alt=""
                          width={16}
                          height={16}
                        />
                      </span>
                      {property.areaSqFt} sqft
                    </li>
                  </ul>
                  <div className="property-bottom">
                    <h6 className="box-title">{property.price}</h6>
                    <Link className="th-btn sm style3 radius" href="/contact-us">
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}