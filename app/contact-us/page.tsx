import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactInquiryForm from "../components/ContactInquiryForm";
import { contactInquiryFields, contactPageContent } from "../strings";

export const metadata: Metadata = {
  title: "Contact Real Estate Experts",
  description:
    "Contact PPS Group of Realty in Noida for apartments, villas, plots, commercial properties and property investment guidance.",
  keywords: [
    "contact property consultant Noida",
    "PPS Group of Realty contact",
    "real estate enquiry Noida",
  ],
  openGraph: {
    title: "Contact PPS Group of Realty",
    description:
      "Speak with our property experts in Noida about buying, selling or investing.",
    type: "website",
  },
};

export default function ContactUsPage() {
  return (
    <main>
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: `url('${contactPageContent.breadcrumbImage}')` }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">{contactPageContent.breadcrumbTitle}</h1>
            <ul className="breadcumb-menu">
              <li><Link href="/">Home</Link></li>
              <li>Contact with Us</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="contact-area-2 space-top" id="contact-sec">
        <div className="container">
          <div className="row gy-4 justify-content-center">
            {contactPageContent.features.map((feature) => (
              <div className="col-xl-4 col-lg-6 contact-feature-wrap" key={feature.label}>
                <div className="contact-feature">
                  <div className="contact-feature-icon">
                    <i className={feature.icon} aria-hidden="true" />
                  </div>
                  <div className="media-body">
                    <p className="contact-feature_label">{feature.label}</p>
                    <a className="contact-feature_link" href={feature.href}>
                      {feature.value}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-form-area">
        <div className="container">
          <div className="row gx-0">
            <div className="col-xl-12">
              <div className="contact-all-wrapper">
                <div className="contact-form-wrap">
                  <ContactInquiryForm
                    fields={contactInquiryFields}
                    submitLabel="Send your enquiry"
                    className="contact-form"
                  />
                </div>
                <div className="contact-form-thumb overflow-hidden">
                  <Image
                    src={contactPageContent.contactImage}
                    alt={contactPageContent.contactImageAlt}
                    width={720}
                    height={860}
                    sizes="(max-width: 1199px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-top" aria-label="Our location">
        <div className="container-fluid p-0">
          <div className="contact-map">
            <iframe
              src={contactPageContent.mapEmbedUrl}
              title="Map to PPS Group of Reality in Noida"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="contact-icon">
              <Image
                src="/assets/img/icon/con-location-dot.svg"
                alt=""
                width={32}
                height={32}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}