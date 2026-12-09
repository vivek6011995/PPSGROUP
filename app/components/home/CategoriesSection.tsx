

"use client";

import { useEffect, useRef } from "react";

type SwiperInstance = {
    destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
};

declare global {
    interface Window {
        Swiper?: new (element: HTMLElement, options: Record<string, unknown>) => SwiperInstance;
    }
}

    export type PropertyCategory = {
        name: string;
        propertyCount: number;
        icon: string;
    };

    export default function CategoriesSection({
        categories,
    }: {
        categories: PropertyCategory[];
    }) {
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
                        400: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        992: { slidesPerView: 4 },
                        1200: { slidesPerView: 6 },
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

            initializeSlider();
            window.addEventListener("legacy-assets-ready", initializeSlider);

            return () => {
                window.removeEventListener("legacy-assets-ready", initializeSlider);
                ownedInstance?.destroy(true, true);
            };
        }, []);

        return (
            <section className="category-sec-2 position-relative  bg-white space-extra-top">
                <div className="container">
                    <div className="title-area text-center mb-50">
                        <h3 className="sub-title text-anime-style-2">
                            <span className="double-line" /> CATEGORIES
                        </h3>
                        <h2 className="sec-title text-anime-style-3">
                            Choose Your Property Type
                        </h2>
                    </div>
                    <div className="slider-area">
                        <div
                            className="swiper th-slider"
                            id="categorySlider1"
                            ref={sliderRef}
                            data-react-slider="true"
                            data-slider-options='{"breakpoints":{"0":{"slidesPerView":1},"400":{"slidesPerView":2},"768":{"slidesPerView":3},"992":{"slidesPerView":4},"1200":{"slidesPerView":6}}}'
                        >
                            <div className="swiper-wrapper">
                                {categories.map((category) => (
                                    <div className="swiper-slide" key={category.name}>
                                        <div className="category-card style-2">
                                            <div className="box-icon">
                                                <img src={category.icon} alt="" />
                                            </div>
                                            <h3 className="box-title">{category.name}</h3>
                                            <p className="box-subtitle">
                                                {category.propertyCount} {category.propertyCount === 1 ? "Property" : "Properties"}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="slider-pagination style-2" />
                        </div>
                    </div>
                </div>
            </section>
        );
    }