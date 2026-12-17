import type { Metadata } from "next";
import BlogIndexContent from "./BlogIndexContent";
import { blogArticles } from "../strings";

export const metadata: Metadata = {
  title: "Real Estate Blog",
  description:
    "Read practical real estate guides for buying apartments, renting flats, investing in plots and choosing property in Noida.",
  keywords: [
    "real estate blog Noida",
    "apartment buying guide",
    "property investment tips",
    "flat rental guide",
  ],
  openGraph: {
    title: "Real Estate Blog | PPS Group of Realty",
    description:
      "Expert tips and practical guides for property buyers, renters and investors.",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <main>
      <BlogIndexContent articles={blogArticles} />
    </main>
  );
}