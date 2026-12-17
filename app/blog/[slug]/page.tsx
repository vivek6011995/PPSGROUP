import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomeBlogDetailsSection from "../../components/home/HomeBlogDetailsSection";
import { blogArticles } from "../../strings";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | PPS Group of Realty`,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) notFound();

  return (
    <main>
      <HomeBlogDetailsSection article={article} />
    </main>
  );
}
