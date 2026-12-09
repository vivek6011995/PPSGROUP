"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { contactInquiryFields } from "../strings";
import ContactInquiryForm from "./ContactInquiryForm";
import type { ListingProperties } from "./home/ListingPropertiesSection";

type ViewMode = "grid" | "list";

const sidebarContactFields = contactInquiryFields.map((field) => ({
  ...field,
  columnClass: "col-12",
}));

function PropertyCard({
  property,
  viewMode,
}: {
  property: ListingProperties;
  viewMode: ViewMode;
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const image = property.images[activeImageIndex];

  const changeImage = (direction: -1 | 1) => {
    setActiveImageIndex((index) =>
      (index + direction + property.images.length) % property.images.length,
    );
  };

  return (
    <article className={`popular-list-1 ${viewMode}-style`}>
      <div className="thumb-wrapper">
        <div className="th-slider">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <a className="popular-popup-image" href={image}>
                <Image
                  src={image}
                  alt={property.title}
                  width={640}
                  height={480}
                  sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                />
              </a>
            </div>
          </div>
          {property.images.length > 1 ? (
            <div className="icon-wrap">
              <button
                className="slider-arrow slider-prev"
                type="button"
                aria-label={`Previous image of ${property.title}`}
                onClick={() => changeImage(-1)}
              >
                <i className="far fa-arrow-left" aria-hidden="true" />
              </button>
              <button
                className="slider-arrow slider-next"
                type="button"
                aria-label={`Next image of ${property.title}`}
                onClick={() => changeImage(1)}
              >
                <i className="far fa-arrow-right" aria-hidden="true" />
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
              <Image src="/assets/img/icon/bed.svg" alt="" width={16} height={16} />
            </span>
            Beds {property.bedrooms}
          </li>
          <li>
            <span className="icon">
              <Image src="/assets/img/icon/bath.svg" alt="" width={16} height={16} />
            </span>
            Baths {property.bathrooms}
          </li>
          <li>
            <span className="icon">
              <Image src="/assets/img/icon/sqft.svg" alt="" width={16} height={16} />
            </span>
            {property.areaSqFt} sqft
          </li>
        </ul>
        <div className="property-bottom">
          <h6 className="box-title">{property.price}</h6>
          <Link className="th-btn sm style3 pill" href="/contact-us">
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function CategoryPropertyListings({
  properties,
  subtitle,
}: {
  properties: ListingProperties[];
  subtitle: string;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  return (
    <section className="th-blog-wrapper space-top space-extra-bottom">
      <div className="container">
        <div className="th-sort-bar property-style">
          <div className="row justify-content-between align-items-center">
            <div className="col-md">
              <p className="sub-title mt-2 mb-0 text-start">
                <span className="double-line" />Property Listing
              </p>
              <h4 className="box-title text-start fadeinup wow">
                 {subtitle}
              </h4>
              
            </div>
            <div className="col-md-auto">
              <div className="sorting-filter-wrap fadeinup wow">
                <div className="nav" role="tablist" aria-label="Listing view">
                   <a
                    className={viewMode === "grid" ? "active" : ""}
                    href="#tab-grid"
                    id="tab-shop-grid"
                    role="tab"
                    aria-controls="tab-grid"
                    aria-selected={viewMode === "grid"}
                    onClick={(event) => {
                      event.preventDefault();
                      setViewMode("grid");
                    }}
                  >
                    <i className="fa-light fa-grid-2" aria-hidden="true" />
                    <span className="visually-hidden">Grid view</span>
                  </a>
                  <a
                    className={viewMode === "list" ? "active" : ""}
                    href="#tab-list"
                    id="tab-shop-list"
                    role="tab"
                    aria-controls="tab-list"
                    aria-selected={viewMode === "list"}
                    onClick={(event) => {
                      event.preventDefault();
                      setViewMode("list");
                    }}
                  >
                    <i className="fa-solid fa-list" aria-hidden="true" />
                    <span className="visually-hidden">List view</span>
                  </a>
                 
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="tab-content" id="nav-tabContent">
          <div
            className={`tab-pane fade${viewMode === "grid" ? " active show" : ""}`}
            id="tab-grid"
            role="tabpanel"
            aria-labelledby="tab-shop-grid"
            hidden={viewMode !== "grid"}
          >
            <div className="row gy-40">
              {properties.map((property) => (
                <div
                  className="col-xl-4 col-lg-6 col-md-6 fadeinup wow"
                  key={property.title}
                >
                  <PropertyCard property={property} viewMode="grid" />
                </div>
              ))}
            </div>
          </div>
          <div
            className={`tab-pane fade${viewMode === "list" ? " active show" : ""}`}
            id="tab-list"
            role="tabpanel"
            aria-labelledby="tab-shop-list"
            hidden={viewMode !== "list"}
          >
            <div className="row gy-40 justify-content-center">
              <div className="col-xl-8 col-lg-12">
                <div className="row gy-30">
                  {properties.map((property) => (
                    <div className="col-xl-12 fadeinup wow" key={property.title}>
                      <PropertyCard property={property} viewMode="list" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-xl-4 col-lg-6">
                <aside className="sidebar-area">
                  <div className="widget sidebar-contact-form">
                    <h3 className="widget_title">Contact Us</h3>
                    <ContactInquiryForm
                      fields={sidebarContactFields}
                      submitLabel="Send your enquiry"
                      className="contact-form"
                    />
                  </div>
                  <div
                    className="widget widget_banner"
                    style={{
                      backgroundImage: "url('/assets/img/bg/widget_banner.jpg')",
                    }}
                  >
                    <div className="widget-banner">
                      <h2 className="title">
                        Thoughtful guidance for your next move
                      </h2>
                      <Link href="/services" className="th-btn radius">
                        Explore our services
                      </Link>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
