import Link from "next/link";
import Image from "next/image";
const contactItems = [
  { icon: "fas fa-phone", href: "tel:+918700003499", label: "+91 8700003499" },
  { icon: "fas fa-envelope", href: "mailto:pawan.rawat@ppsgroupofrealty.com", label: "pawan.rawat@ppsgroupofrealty.com" },
  { icon: "fas fa-location-dot", label: "Alphathum, Sector 90, Noida" },
];

const footerGroups = [
  {
    title: "Property",
    links: ["Villa", "Commercial", "Farm houses", "Apartments"],
    href: "/services",
  },
  {
    title: "Quick links",
    links: [
      { label: "About us", href: "/about-us" },
      { label: "Services", href: "/services" },
      { label: "Blogs", href: "/blog" },
      { label: "Contact us", href: "/contact-us" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact us", href: "/contact-us" },
      { label: "Property enquiries", href: "/contact-us" },
      { label: "FAQs", href: "/contact-us" },
    ],
  },
];

const galleryItems = [1, 2, 3, 5, 6, 7, 4];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: "fab fa-facebook-f" },
  { label: "X", href: "https://www.x.com/", icon: "fab fa-twitter" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "fab fa-linkedin-in" },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send?phone=918700003499&text=Hello%20PPS%20Group%20of%20Realty%2C%20I%20am%20interested%20in%20buying%20a%20property.%20Please%20share%20available%20properties%2C%20pricing%2C%20and%20site%20visit%20details.",
    icon: "fab fa-whatsapp",
  },
];

export default function SiteFooter() {
  return (
    <footer className="footer-wrapper footer-layout1">
      <div className="footer-top-shape animation-infinite" aria-hidden="true" />
      <div className="widget-area">
        <div className="container">
          <div className="footer-all-widget-wrapper">
            <div className="footer-all-widget-item">
              <div className="widget footer-widget">
                 <div className="about-logo">
                    <Link href="/" aria-label="PPS Group of Reality home">
                      <Image
                        src="/assets/img/logo2.png"
                        alt="PPS Group of Reality"
                        width={185}
                        height={48}
                        priority
                      />
                    </Link>
                  </div>
                <h3 className="widget_title mb-3">About PPS Group</h3>
                <div className="th-widget-about">
                  <p className="about-text">
                  With over 25 years of experience in the real estate sector, PPS Group of Realty stands as a trusted name in property solutions.
                  </p>
                 
                 
                </div>
              </div>
            </div>
            <div className="footer-all-widget-item">
              <div className="footer-right-wrap">
                <div className="footer-item-wrap">
                  {footerGroups.map((group) => (
                    <div className="footer-item" key={group.title}>
                      <div className="widget widget_nav_menu footer-widget">
                        <h3 className="widget_title">{group.title}</h3>
                        <div className="menu-all-pages-container">
                          <ul className="menu">
                            {group.links.map((item) => {
                              const link = typeof item === "string"
                                ? { label: item, href: group.href ?? "/services" }
                                : item;

                              return (
                                <li key={link.label}>
                                  <Link href={link.href}>
                                    {group.title === "Property" ? `#${link.label}` : link.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="footer-item">
                    <div className="widget widget_banner footer-widget">
                      <h3 className="widget_title">Contact Info</h3>
                      <div className="footer-info-wrap">
                    {contactItems.map((item) => (
                      <div className="footer-info" key={item.label}>
                        <i className={item.icon} aria-hidden="true" />
                        <p className="info-box_link">
                          {item.href ? (
                            <a href={item.href}>{item.label}</a>
                          ) : (
                            <span>{item.label}</span>
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                    </div>
                  </div>
                </div>
             
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright-wrap">
        <div className="footer-bottom-top-shape animation-infinite" aria-hidden="true" />
        <div className="container">
          <div className="row gy-3 justify-content-lg-between justify-content-center align-items-center">
            <div className="col-lg-7">
              <p className="copyright-text">
                Copyright © 2026 <Link href="/">PPS Group of Reality</Link>. All Rights Reserved.
              </p>
            </div>
            <div className="col-auto">
              <div className="footer-default-copy-right">
                <p>Social Media:</p>
                <div className="th-social">
                  {socialLinks.map((social) => (
                    <a
                      href={social.href}
                      aria-label={social.label}
                      key={social.label}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className={social.icon} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    
    </footer>
  );
}
