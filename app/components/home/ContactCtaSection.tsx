import Image from "next/image";
import Link from "next/link";
import ContactInquiryForm from "../ContactInquiryForm";
import { contactInquiryFields } from "../../strings";

export type ContactMarqueeItem = {
  text: string;
  href: string;
};

export type ContactCtaContent = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  image: string;
  imageAlt: string;
  visualEyebrow: string;
  visualTitle: string;
};

export default function ContactCtaSection({
  marqueeItems,
  content,
}: {
  marqueeItems: ContactMarqueeItem[];
  content: ContactCtaContent;
}) {
  return (
    <section>
      <div className="overflow-hidden space-bottom">
        <div className="marquee-wrapper p-0">
          <div className="marquee">
            {[0, 1].map((group) => (
              <div
                className="marquee-group style2"
                key={group}
                aria-hidden={group === 1}
              >
                {marqueeItems.map((item, index) => (
                  <div className="text" key={`${item.text}-${index}`}>
                    <Link href={item.href} tabIndex={group === 1 ? -1 : undefined}>
                      <Image
                        src="/assets/img/icon/marquee-icon-1-1.svg"
                        alt=""
                        width={65}
                        height={56}
                      />
                      {item.text}
                    </Link>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-smoke overflow-hidden">
        <div className="container">
          <div className="row gx-0">
            <div className="col-xl-6">
              <div className="contact-form2">
                <div className="title-area text-left pe-xl-5 me-xl-5">
                  <p className="sub-title text-anime-style-2">
                    <span className="double-line" /> {content.eyebrow}
                  </p>
                  <h2 className="sec-title text-anime-style-3">{content.title}</h2>
                  <p>{content.description}</p>
                </div>
                <ContactInquiryForm
                  fields={contactInquiryFields}
                  submitLabel={content.actionLabel}
                  className="ContactInquiryForm-form"
                />
              </div>
            </div>
            <div className="col-xl-6">
              <div className="contact-title-area">
                <div className="box-img">
                  <Image
                    src={content.image}
                    alt={content.imageAlt}
                    width={800}
                    height={720}
                    sizes="(max-width: 1199px) 100vw, 50vw"
                  />
                </div>
                <div className="box-content">
                  <div className="title-area white mb-30 text-left pe-xl-5 me-xl-5">
                    <p className="sub-title text-anime-style-2">
                      <span className="double-line" /> {content.visualEyebrow}
                    </p>
                    <h2 className="sec-title text-anime-style-3 pe-xl-5 me-xl-5 text-white">
                      {content.visualTitle}
                    </h2>
                  </div>
                  <div className="btn fadeinup wow">
                    <Link href="/contact-us" className="th-btn style2">
                      Book an appointment
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}