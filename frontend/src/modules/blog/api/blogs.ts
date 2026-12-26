import type { Blog } from "../domain/blog";
import { getPortfolioDocument } from "../../content";

export function getBlogs(): Blog[] {
  return getPortfolioDocument().blogs as Blog[];
}

export function getBlogBySlug(slug: string): Blog | undefined {
  return getBlogs().find((blog) => blog.slug === slug);
}
