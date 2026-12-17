"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

type SwiperInstance = {
    allowTouchMove: boolean;
    destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
};

type PanolensViewer = {
    add: (panorama: unknown) => void;
    addEventListener: (event: "enter" | "exit", callback: () => void) => void;
};

type PanolensLibrary = {
    ImagePanorama: new (image: string) => unknown;
    Viewer: new (options: {
        container: HTMLElement;
        autoRotate: boolean;
        autoRotateSpeed: number;
        controlBar: boolean;
        enableZoom: boolean;
    }) => PanolensViewer;
};

export type ExploreProperty = {
    title: string;
    price: string;
    pricePeriod: string;
    description: string;
    bedrooms: number;
    bathrooms: number;
    areaSqFt: number;
    href: string;
    images: string[];
};

export default function ExploreCitesSection({ property }: { property: ExploreProperty }) {
    const sliderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        let ownedInstance: SwiperInstance | null = null;
        const viewers: PanolensViewer[] = [];
        const browserLibraries = window as unknown as {
            Swiper?: new (element: HTMLElement, options: Record<string, unknown>) => SwiperInstance;
            PANOLENS?: PanolensLibrary;
        };

        const initializeSlider = () => {
            const SwiperConstructor = browserLibraries.Swiper;
            if (!SwiperConstructor || (slider as HTMLDivElement & { swiper?: SwiperInstance }).swiper) return;

            ownedInstance = new SwiperConstructor(slider, {
                slidesPerView: 1,
                effect: "fade",
                fadeEffect: { crossFade: true },
                autoplay: property.images.length > 1 ? { delay: 6000, disableOnInteraction: false } : false,
                loop: property.images.length > 1,
                speed: 1000,
                allowTouchMove: false,
                navigation: {
                    prevEl: slider.querySelector(".slider-prev"),
                    nextEl: slider.querySelector(".slider-next"),
                },
            });
        };

        const initializePanoramas = () => {
            const Panolens = browserLibraries.PANOLENS;
            if (!Panolens || viewers.length > 0) return;

            slider.querySelectorAll<HTMLElement>(".explore-single-slide[data-panorama-src]").forEach((container) => {
                const image = container.dataset.panoramaSrc;
                if (!image) return;

                const viewer = new Panolens.Viewer({
                    container,
                    autoRotate: true,
                    autoRotateSpeed: 0.3,
                    controlBar: false,
                    enableZoom: true,
                });
                viewer.add(new Panolens.ImagePanorama(image));
                viewer.addEventListener("enter", () => {
                    if (ownedInstance) ownedInstance.allowTouchMove = false;
                });
                viewer.addEventListener("exit", () => {
                    if (ownedInstance) ownedInstance.allowTouchMove = true;
                });
                viewers.push(viewer);
            });
        };

        const initialize = () => {
            initializeSlider();
            initializePanoramas();
        };

        initialize();
        window.addEventListener("legacy-assets-ready", initialize);
        window.addEventListener("legacy-panolens-ready", initializePanoramas);

        return () => {
            window.removeEventListener("legacy-assets-ready", initialize);
            window.removeEventListener("legacy-panolens-ready", initializePanoramas);
            ownedInstance?.destroy(true, true);
            viewers.forEach((viewer) => (viewer as PanolensViewer & { dispose?: () => void }).dispose?.());
        };
    }, [property.images]);

    return (
        <section className="explore-cites-sec overflow-hidden">
            <div className="container-fluid p-0">
                <div className="row flex-row-reverse">
                    <div className="col-xl-12">
                        <div className="explore-single-item">
                            <div className="main-container">
                                <div
                                    className="swiper th-slider panoramaSlide1"
                                    id="exploreCitesSlider"
                                    ref={sliderRef}
                                    data-react-slider="true"
                                >
                                    <div className="swiper-wrapper">
                                        {property.images.map((image) => (
                                            <div className="swiper-slide" key={image}>
                                                <div className="explore-single-slide" data-panorama-src={image} />
                                            </div>
                                        ))}
                                    </div>
                                    <button type="button" className="slider-arrow slider-prev style3" aria-label="Previous panorama">
                                        <i className="far fa-arrow-left" />
                                    </button>
                                    <button type="button" className="slider-arrow slider-next style3" aria-label="Next panorama">
                                        <i className="far fa-arrow-right" />
                                    </button>
                                </div>
                            </div>
                            <div className="icon-wrap add-explore-city-icon">
                                <div className="animation"><i className="fa-solid fa-plus" /></div>
                            </div>
                            <article className="popular-list-1 explore-card">
                                <div className="property-content">
                                    <div className="media-body">
                                        <h3 className="box-title">{property.title}</h3>
                                        <h5 className="price">
                                            {property.price} <span className="month">{property.pricePeriod}</span>
                                        </h5>
                                        <p className="box-text">{property.description}</p>
                                    </div>
                                    <div className="bottom-wrap">
                                        <ul className="property-featured">
                                              <li><span className="icon"><Image src="/assets/img/icon/bed.svg" alt="" width={16} height={16} /></span>Beds {property.bedrooms}</li>
                                              <li><span className="icon"><Image src="/assets/img/icon/bath.svg" alt="" width={16} height={16} /></span>Baths {property.bathrooms}</li>
                                              <li><span className="icon"><Image src="/assets/img/icon/sqft.svg" alt="" width={16} height={16} /></span>{property.areaSqFt} sqft</li>
                                        </ul>
                                        <div className="property-bottom">
                                            <Link className="th-btn sm style3 pill" href={property.href} aria-label={`Explore ${property.title}`}>Explore property</Link>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}