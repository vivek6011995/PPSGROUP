import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Properties in Noida",
  description:
    "Explore apartments, builder flats, land, townhouses, villas, penthouses and commercial properties in Noida with PPS Group of Realty.",
  keywords: [
    "properties in Noida",
    "apartments for sale",
    "builder flats",
    "plots in Noida",
  ],
  openGraph: {
    title: "Properties in Noida | PPS Group of Realty",
    description:
      "Browse verified residential and commercial property options across Noida and nearby areas.",
    type: "website",
  },
};

const property = [
  {
    title: "Apartment",
    description:
      "Assistance in finding, negotiating, and purchasing residential, commercial, or investment properties. Includes market research.",
    image: "/assets/img/service/service_inner_1.jpg",
  },
  {
    title: "Builder Flats",
    description:
      "Expert advice and guidance on property renovation projects. Includes budget planning, design recommendations, and contractor selection.",
    image: "/assets/img/service/service_inner_2.jpg",
  },
  {
    title: "Land/Plot",
    description:
      "Comprehensive analysis of potential real estate investment opportunities. Includes financial projections and risk assessments.",
    image: "/assets/img/service/service_inner_3.jpg",
  },
  {
    title: "Townhouse",
    description:
      "Professional advice on property investments, market trends, legal compliance, and financial planning for individuals or businesses looking to buy or sell.",
    image: "/assets/img/service/service_inner_4.jpg",
  },
  {
    title: "Penthouse",
    description:
      "Professional management services for residential or commercial properties. Includes rent collection and maintenance coordination.",
    image: "/assets/img/service/service_inner_5.jpg",
  },
  {
    title: "Cottage",
    description:
      "Expert advice and guidance on interior design concepts, color schemes, furniture selection, and space planning.",
    image: "/assets/img/service/service_inner_6.jpg",
  },
  {
    title: "Kawasaki",
    description:
      "Professional assistance in planning and executing home renovation projects. Includes budgeting, contractor selection, and project management.",
    image: "/assets/img/service/service_inner_7.jpg",
  },
  {
    title: "Industrial property",
    description:
      "Overseeing daily operations of rental properties, including rent collection, maintenance, and tenant relations for hassle-free ownership.",
    image: "/assets/img/service/service_inner_8.jpg",
  },
] as const;

export default function PropertyPage() {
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
            <h1 className="breadcumb-title">Our Properties</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Our Properties</li>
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
            {property.map((property, index) => (
              <div
                className="col-xl-4 col-md-12 fadeinup wow"
                key={property.image}
              >
                <div className="service-card">
                  <div className="box-thumb">
                    <Link
                      href="/contact-us"
                      aria-label={`Inquire about ${property.title}`}
                    >
                      <Image
                        src={property.image}
                        alt={property.title}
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
                      <Link href="/contact-us">{property.title}</Link>
                    </h3>
                    <p className="box-text">{property.description}</p>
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
