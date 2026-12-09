import type { Metadata } from "next";
import BlogIndexContent from "./BlogIndexContent";
import { blogArticles } from "../strings";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Ideas and perspectives on finding, choosing, and making the most of a place.",
};

export default function BlogPage() {
  return (
    <main>
      <BlogIndexContent articles={blogArticles} />
    </main>
  );
}