"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavigationLink = {
  label: string;
  href: string;
};

type NavigationItem = NavigationLink & {
  children?: NavigationLink[];
};

const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Property",
    href: "/property",
    children: [
      { label: "Apartment", href: "/apartment" },
      { label: "Builder Flats", href: "/builder-flats" },
      { label: "Land/Plot", href: "/land-plot" },
      { label: "Townhouse", href: "/townhouse" },
      { label: "Penthouse", href: "/penthouse" },
      { label: "Cottage", href: "/cottage" },
      { label: "Kawasaki", href: "/kawasaki" },
      { label: "Industrial property", href: "/industrial-property" },
     
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Flats Buy", href: "/flats-buy" },
      { label: "Flat Rent", href: "/flat-rent" },
      { label: "Flat Resale", href: "/flat-resale" },
      { label: "Flat interior design ", href: "/flat-interior-design" },
    ],
  },
    {
    label: "Gallery",
    href: "/gallery",
},
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href);
}

function NavigationItems({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      {navigation.map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <li
            key={item.label}
            className={`${item.children ? "menu-item-has-children" : ""} ${active ? "active" : ""}`.trim()}
          >
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
            {item.children ? (
              <ul className="sub-menu">
                {item.children.map((child) => {
                  const childActive = isActivePath(pathname, child.href);

                  return (
                    <li key={`${item.label}-${child.label}`}>
                      <Link
                        href={child.href}
                        onClick={onNavigate}
                        className={childActive ? "active" : undefined}
                        aria-current={childActive ? "page" : undefined}
                      >
                        {child.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </li>
        );
      })}
    </>
  );
}

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isHomePage = pathname === "/";
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <div
        className="th-menu-wrapper"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMobileMenu();
        }}
      >
        <div className="th-menu-area text-center"><button type="button" className="th-menu-toggle" aria-label="Close navigation menu" onClick={closeMobileMenu}><i className="fal fa-times" aria-hidden="true"></i></button>
            <div className="mobile-logo">  <Link href="/">
               <Image
                src="/assets/img/logo.png"
                alt="PPS Group of Reality"
                width={185}
                height={48}
              /></Link></div>
            <div className="th-mobile-menu">
               <ul id="pps-mobile-menu">
                 <NavigationItems pathname={pathname} onNavigate={closeMobileMenu} />
                </ul>
            </div>
        </div>
    </div>
      <header
        className={`th-header header-default ${isHomePage ? "header-layout1" : ""} pps-header`}
      >
        <div className="header-top">
          <div className="container">
            <div className="row justify-content-center justify-content-lg-between align-items-center gy-2">
              <div className="col-auto d-none d-lg-block">
                <div className="header-links">
                  <ul>
                    <li>
                      <i className="fa-solid fa-envelope" aria-hidden="true" />
                      <a href="mailto:pawan.rawat@ppsgroupofrealty.com">pawan.rawat@ppsgroupofrealty.com</a>
                    </li>
                    <li>
                      <i className="fa-solid fa-phone" aria-hidden="true" />
                      <a href="tel:+918700003499">+91 8700003499</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-auto">
                <div className="header-links">
                  <ul>
                    <li>
                      <div className="th-social">
                        <a href="https://facebook.com/profile.php?id=61582086365312" aria-label="Facebook">
                          <i className="fab fa-facebook-f" aria-hidden="true" />
                        </a>
                        <a href="https://www.linkedin.com/" aria-label="LinkedIn">
                          <i className="fab fa-linkedin-in" aria-hidden="true" />
                        </a>
                        <a href="https://www.instagram.com/ppsgroupsofreality" aria-label="Instagram">
                          <i className="fab fa-instagram" aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky-wrapper">
          <div className="menu-area">
            <div className="container">
              <div className="row align-items-center justify-content-between">
                <div className="col-auto">
                  <div className="header-logo">
                    <Link href="/" aria-label="PPS Group of Reality home">
                     
                     
                      <Image
                        src={isHomePage ? "/assets/img/logo2.png" : "/assets/img/logo.png"}
                        alt="PPS Group of Reality"
                        width={185}
                        height={48}
                        priority
                      />
                    </Link>
                  </div>
                </div>

                <div className="col-auto">
                  <nav
                    className="main-menu d-none d-lg-inline-block"
                    aria-label="Main navigation"
                  >
                    <ul>
                      <NavigationItems pathname={pathname} />
                    </ul>
                  </nav>
                  <button
                    type="button"
                    className="th-menu-toggle d-block d-lg-none"
                    aria-label="Open navigation menu"
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="pps-mobile-menu"
                    onClick={() => setIsMobileMenuOpen(true)}
                  >
                    <i className="far fa-bars" aria-hidden="true" />
                  </button>
                </div>

                <div className="col-auto d-none d-xl-block">
                  <div className="header-button">
                    <Link href="/contact-us" className={`th-btn outline pill ${isHomePage ? "text-white" : "th-btn-gloden"}`}>
                     Enquire now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
          <div className="social-contact">
        <a
          className="curser-pointer"
          href="https://api.whatsapp.com/send?phone=918700003499&text=Hello%20PPS%20Group%20of%20Realty%2C%20I%20am%20interested%20in%20buying%20a%20property.%20Please%20share%20available%20properties%2C%20pricing%2C%20and%20site%20visit%20details."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with PPS Group of Realty on WhatsApp"
        >
            <div className="social-btn bg-white"><span><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" className="text-[#03A84E]" height="38" width="38" xmlns="http://www.w3.org/2000/svg">
                        <path fill="none" d="M0 0h24v24H0z"></path>
                        <path d="M19.05 4.91A9.816 9.816 0 0012.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zm-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 012.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28z">
                        </path>
                    </svg></span>
                <p>Whatsapp</p>
            </div>
        </a>
        <a className="curser-pointer" href="tel:8700003499" target="_blank">
            <div className="social-btn bg-white">
                <span>
                    <svg width="36" height="37" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_525_474)">
                            <path d="M7.5 6.49219H13.5L16.5 13.9922L12.75 16.2422C14.3564 19.4995 16.9927 22.1358 20.25 23.7422L22.5 19.9922L30 22.9922V28.9922C30 29.7878 29.6839 30.5509 29.1213 31.1135C28.5587 31.6761 27.7957 31.9922 27 31.9922C21.1489 31.6366 15.6302 29.1519 11.4852 25.0069C7.34026 20.862 4.85557 15.3433 4.5 9.49219C4.5 8.69654 4.81607 7.93348 5.37868 7.37087C5.94129 6.80826 6.70435 6.49219 7.5 6.49219Z" stroke="#0E72CF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                            <path d="M22.5 10.9922C23.2956 10.9922 24.0587 11.3083 24.6213 11.8709C25.1839 12.4335 25.5 13.1965 25.5 13.9922" stroke="#0E72CF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                            <path d="M22.5 4.99219C24.8869 4.99219 27.1761 5.9404 28.864 7.62823C30.5518 9.31605 31.5 11.6052 31.5 13.9922" stroke="#0E72CF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                        </g>
                        <defs>
                            <clipPath id="clip0_525_474">
                                <rect width="36" height="36" fill="#0E72CF" transform="translate(0 0.493164)"></rect>
                            </clipPath>
                        </defs>
                    </svg>
                </span>
                <p>Phone</p>
            </div>
        </a>

    </div>
      </header>
    </>
  );
}