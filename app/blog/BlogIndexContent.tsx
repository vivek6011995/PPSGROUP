import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "../components/home/HomeBlogSection";

export default function BlogIndexContent({
  articles,
}: {
  articles: BlogArticle[];
}) {
  return (
    <>
      <div className="breadcumb-wrapper" data-bg-src="/assets/img/blog/breadcrumb-bg.jpg">
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">Blog</h1>
            <ul className="breadcumb-menu">
              <li><Link href="/">Home</Link></li>
              <li>Blog</li>
            </ul>
          </div>
        </div>
      </div>
      <section className="th-blog-wrapper space-top space-extra-bottom">
        <div className="container">
          <div className="row gy-30 justify-content-center">
            {articles.map((article) => (
              <div className="col-lg-4 col-md-6" key={article.slug}>
                <article className="blog-card">
                  <div className="blog-img">
                    <Link href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}>
                      <Image
                        src={article.image}
                        alt={article.title}
                        width={640}
                        height={440}
                        sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                      />
                    </Link>
                    <div className="date">
                      <Link href={`/blog/${article.slug}`} aria-label={`Read article from ${article.date}`}>
                        {article.dateDay} {article.dateMonth}
                      </Link>
                    </div>
                  </div>
                  <div className="blog-content">
                    <div className="blog-meta">
                      <span><i className="fa-solid fa-user" aria-hidden="true" /> {article.author}</span>
                    </div>
                    <h2 className="box-title">
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="box-text">{article.excerpt}</p>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="th-btn pill style3"
                      aria-label={`Read ${article.title}`}
                    >
                      Read {article.category} article
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
