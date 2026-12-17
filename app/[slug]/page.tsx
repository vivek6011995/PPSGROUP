import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryPropertyListings from "../components/CategoryPropertyListings";
import { categoryListingPages } from "../category-listing-data";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(categoryListingPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = categoryListingPages[slug];

  if (!page) {
    notFound();
  }

  return {
    title: page.title,
    description: `${page.description} Find verified options and expert guidance from PPS Group of Realty in Noida.`,
    openGraph: {
      title: `${page.title} in Noida | PPS Group of Realty`,
      description: `${page.description} Discover options with trusted property guidance.`,
      type: "website",
    },
  };
}

export default async function CategoryListingPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const page = categoryListingPages[slug];

  if (!page) {
    notFound();
  }

  return (
    <main>
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: "url('/assets/img/bg/breadcrumb-bg.jpg')" }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">{page.title}</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>{page.title}</li>
            </ul>
          </div>
        </div>
      </div>
      <CategoryPropertyListings
        properties={page.properties}
        subtitle={page.title}
      />
    </main>
  );
}
