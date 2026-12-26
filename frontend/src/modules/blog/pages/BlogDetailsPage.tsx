import { useParams } from "react-router-dom";

import { getBlogBySlug } from "../api/blogs";
import { BlogDetails } from "../components/BlogDetails";
import { EmptyState } from "../../../shared/index";
import { readSafely } from "../../../shared/index";

export function BlogDetailsPage() {
  const { slug = "" } = useParams();
  const { data, error } = readSafely(() => getBlogBySlug(slug));

  if (error) {
    return (
      <div className="page">
        <EmptyState title="Could not load article" message="The article details could not be loaded." />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="page">
        <EmptyState title="Article not found" message="The post you requested could not be found." />
      </div>
    );
  }

  return (
    <div className="page">
      <BlogDetails blog={data} />
    </div>
  );
}
