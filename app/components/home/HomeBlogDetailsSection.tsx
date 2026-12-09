import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "./HomeBlogSection";
import { contactInquiryFields } from "@/app/strings";
import ContactInquiryForm from "../ContactInquiryForm";

const sidebarContactFields = contactInquiryFields.map((field) => ({
  ...field,
  columnClass: "col-12",
}));

export default function HomeBlogDetailsSection({
  article,
}: {
  article: BlogArticle;
}) {
  return (
    <>
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: "url('/assets/img/blog/breadcrumb-bg.jpg')" }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">{article.title}</h1>
            <ul className="breadcumb-menu">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li>{article.category}</li>
            </ul>
          </div>
        </div>
      </div>
      <section className="th-blog-wrapper blog-details space-top space-extra-bottom">
        <div className="container">
          <div className="row">
            <div className="col-xxl-8 col-lg-7">
              <article className="th-blog blog-single">
                <div className="blog-img">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={1100}
                    height={700}
                    priority
                    sizes="(max-width: 991px) 100vw, 66vw"
                  />
                </div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span>{article.author}</span>
                    <span>{article.date}</span>
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="blog-title">{article.title}</h2>
                  <p className="lead">{article.excerpt}</p>
                  {article.body.map((paragraph, index) => (
                    <p className={index === article.body.length - 1 ? "mb-50" : "mb-30"} key={`${index}-${paragraph.slice(0, 24)}`}>
                      {paragraph}
                    </p>
                  ))}
                  {article.quote ? (
                    <blockquote>
                      <p>{article.quote.text}</p>
                      <cite>{article.quote.author}</cite>
                    </blockquote>
                  ) : null}
                  {article.gallery.length > 0 ? (
                    <div className="row gx-30 mt-30 mb-34">
                      {article.gallery.map((image) => (
                        <div className="col-md-6 mb-30" key={image}>
                          <Image
                            className="w-100 rounded-10"
                            src={image}
                            alt={`${article.title} gallery`}
                            width={600}
                            height={420}
                            sizes="(max-width: 767px) 100vw, 33vw"
                          />
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </div>
            <div className="col-xxl-4 col-lg-5">
              <aside className="sidebar-area">
                <div className="widget sidebar-contact-form">
                  <h3 className="widget_title">Contact Us</h3>
                  <ContactInquiryForm
                    fields={sidebarContactFields}
                    submitLabel="Send your enquiry"
                    className="contact-form"
                  />
                </div>
                <div
                  className="widget widget_banner"
                  style={{ backgroundImage: "url('/assets/img/bg/widget_banner.jpg')" }}
                >
                  <div className="widget-banner">
                    <h2 className="title">Thoughtful guidance for your next move</h2>
                    <Link href="/services" className="th-btn radius">
                      Explore our services
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}