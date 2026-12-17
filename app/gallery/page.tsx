import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { galleryFilters } from "../strings";
import GalleryFilterTabs from "./GalleryFilterTabs";

export const metadata: Metadata = {
  title: "Property Gallery",
  description:
    "View residential, commercial, land and investment property images from PPS Group of Realty in Noida.",
  keywords: [
    "PPS Group of Realty gallery",
    "property photos Noida",
    "Noida apartment gallery",
  ],
  openGraph: {
    title: "Property Gallery | PPS Group of Realty",
    description:
      "Explore property photos and project options across Noida and nearby locations.",
    type: "website",
  },
};

export default function Gallery() {
  return (
    <main>
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: "url('/assets/img/bg/breadcrumb-bg.jpg')" }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Amazing Gallery</h1>
            <ul className="breadcumb-menu">
              <li><Link href="/">Home</Link></li>
              <li>Gallery</li>
            </ul>
          </div>
        </div>
      </div>
      <section className="gallery-inner-sec space">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7">
              <div className="title-area text-center mb-2">
                <p className="sub-title text-anime-style-2"><span className="double-line"></span> Gallery</p>
                <h2 className="sec-title mb-4 text-anime-style-3">Stunning Pillar Gallery</h2>
                <GalleryFilterTabs filters={galleryFilters} />
              </div>
            </div>
          </div>
          <div id="gallery-grid" className="row gy-4 justify-content-center">
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-3 filter-item cat3 cat2 cat4">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-1.jpg"
                    alt="PPS property gallery"
                    width={387}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-1.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-6 filter-item cat3 cat3 cat4">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-2.jpg"
                    alt="PPS property gallery"
                    width={798}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-2.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-3 filter-item cat2 cat0 cat4">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-3.jpg"
                    alt="PPS property gallery"
                    width={387}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-3.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-6 filter-item cat2 cat0 cat3">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-4.jpg"
                    alt="PPS property gallery"
                    width={798}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-4.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-3 filter-item cat3 cat1 cat2">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-5.jpg"
                    alt="PPS property gallery"
                    width={387}
                    height={368}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-5.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-3 filter-item cat1 cat2 cat3">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-6.jpg"
                    alt="PPS property gallery"
                    width={387}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-6.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-3 filter-item cat3 cat1 cat4">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-7.jpg"
                    alt="PPS property gallery"
                    width={387}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-7.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-3 filter-item cat2 cat0 cat1">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-8.jpg"
                    alt="PPS property gallery"
                    width={387}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-8.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-6 filter-item cat4 cat3 cat4">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-9.jpg"
                    alt="PPS property gallery"
                    width={798}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-9.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-3 filter-item cat1 cat0 cat1">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-10.jpg"
                    alt="PPS property gallery"
                    width={387}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-10.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-6 filter-item cat0 cat1 cat3">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-11.jpg"
                    alt="PPS property gallery"
                    width={798}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-11.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-xl-4 col-md-6 col-xxl-3 filter-item cat1 cat2 cat0">
              <div className="gallery-card2">
                <div className="gallery-img">
                  <Image
                    src="/assets/img/gallery/gallery-inner-12.jpg"
                    alt="PPS property gallery"
                    width={387}
                    height={360}
                    loading="eager"
                    style={{ width: "100%", height: "auto" }}
                    sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                  />
                  <a
                    className="popular-popup-image"
                    href="/assets/img/gallery/gallery-inner-12.jpg"
                    aria-label="View full-size gallery image"
                  >
                    <i className="fa-solid fa-eye" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>




    </main>
  );
}
