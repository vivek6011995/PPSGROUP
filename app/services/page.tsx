import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate Services",
  description:
    "Get property buying, investment, resale, rental and renovation support from PPS Group of Realty in Noida.",
  keywords: [
    "real estate services Noida",
    "property buying service",
    "property investment advisor",
    "resale property service",
  ],
  openGraph: {
    title: "Real Estate Services | PPS Group of Realty",
    description:
      "Professional, transparent property services from search and site visits to documentation and possession.",
    type: "website",
  },
};

const services = [
  {
    title: "Property Buying Services",
    description:
      "Assistance in finding, negotiating, and purchasing residential, commercial, or investment properties. Includes market research.",
    image: "/assets/img/service/service_inner_1.jpg",
  },
  {
    title: "Home Renovation Consultation",
    description:
      "Expert advice and guidance on property renovation projects. Includes budget planning, design recommendations, and contractor selection.",
    image: "/assets/img/service/service_inner_2.jpg",
  },
  {
    title: "Real Estate Investment Analysis",
    description:
      "Comprehensive analysis of potential real estate investment opportunities. Includes financial projections and risk assessments.",
    image: "/assets/img/service/service_inner_3.jpg",
  },
  {
    title: "Real Estate Consultation",
    description:
      "Professional advice on property investments, market trends, legal compliance, and financial planning for individuals or businesses looking to buy or sell.",
    image: "/assets/img/service/service_inner_4.jpg",
  },
  {
    title: "Property Management",
    description:
      "Professional management services for residential or commercial properties. Includes rent collection and maintenance coordination.",
    image: "/assets/img/service/service_inner_5.jpg",
  },
  {
    title: "Interior Design Consultation",
    description:
      "Expert advice and guidance on interior design concepts, color schemes, furniture selection, and space planning.",
    image: "/assets/img/service/service_inner_6.jpg",
  },
  {
    title: "Home Renovation Services",
    description:
      "Professional assistance in planning and executing home renovation projects. Includes budgeting, contractor selection, and project management.",
    image: "/assets/img/service/service_inner_7.jpg",
  },
  {
    title: "Property Management",
    description:
      "Overseeing daily operations of rental properties, including rent collection, maintenance, and tenant relations for hassle-free ownership.",
    image: "/assets/img/service/service_inner_8.jpg",
  },
  {
    title: "Mortgage and Financing Help",
    description:
      "Connecting buyers with mortgage lenders, helping secure loans, and advising on financing options to make property purchases more accessible.",
    image: "/assets/img/service/service_inner_9.jpg",
  },
] as const;

export default function ServicesPage() {
  return (
    <main>
      <div
        className="breadcumb-wrapper"
        style={{
          backgroundImage: "url('/assets/img/bg/breadcrumb-bg.jpg')",
        }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Our Services</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Our Services</li>
            </ul>
          </div>
        </div>
      </div>
      <section
        className="overflow-hidden space space-extra-bottom"
        id="service-sec"
      >
        <div className="container">
          <div className="row gy-40 justify-content-center">
            {services.map((service, index) => (
              <div
                className="col-xl-4 col-md-12 fadeinup wow"
                key={service.image}
              >
                <div className="service-card">
                  <div className="box-thumb">
                    <Link
                      href="/contact-us"
                      aria-label={`Inquire about ${service.title}`}
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        width={640}
                        height={440}
                        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                      />
                    </Link>
                  </div>
                  <div className="box-content">
                    <div className="icon-wrap">
                      <div className="icon">
                        <Image
                          src="/assets/img/icon/why-icon-1-1.svg"
                          alt=""
                          width={40}
                          height={40}
                        />
                      </div>
                      <div className="number">
                        <h3>{String(index + 1).padStart(2, "0")}</h3>
                      </div>
                    </div>
                    <h3 className="box-title">
                      <Link href="/contact-us">{service.title}</Link>
                    </h3>
                    <p className="box-text">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
