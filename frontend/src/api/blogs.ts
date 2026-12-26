import type { Blog } from "../types/blog";
import { staticPortfolio } from "./staticPortfolio";

export function getBlogs(): Blog[] {
  return staticPortfolio.blogs;
}

export function getBlogBySlug(slug: string): Blog | undefined {
  return staticPortfolio.blogs.find((blog) => blog.slug === slug);
}
