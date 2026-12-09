"use client";

import { useEffect, useState } from "react";

export default function GalleryFilterTabs({
  filters,
}: {
  filters: { label: string; className: string }[];
}) {
  const [activeFilter, setActiveFilter] = useState("*");
  const filterButtons = [
    { label: "View All", value: "*" },
    ...filters.map(({ label, className }) => ({
      label,
      value: `.${className}`,
    })),
  ];

  useEffect(() => {
    const grid = document.querySelector("#gallery-grid");
    if (!grid) return;

    grid.querySelectorAll<HTMLElement>(".filter-item").forEach((item) => {
      item.hidden =
        activeFilter !== "*" && !item.classList.contains(activeFilter.slice(1));
    });
  }, [activeFilter]);

  return (
    <div
      className="filter-menu style-2 indicator-active filter-menu-active mt-2 justify-content-center fadeinup wow"
      data-wow-duration="1.5s"
      data-wow-delay="0.5s"
    >
      {filterButtons.map((filter) => (
        <button
          key={filter.value}
          data-filter={filter.value}
          className={`th-btn tab-btn${activeFilter === filter.value ? " active" : ""}`}
          type="button"
          aria-pressed={activeFilter === filter.value}
          onClick={() => setActiveFilter(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
