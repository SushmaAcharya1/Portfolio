import { Link } from "react-router-dom";

import type { Blog } from "../domain/blog";
import { formatStack } from "../../../shared/index";
import { formatMonthDate } from "../../../shared/index";
import { Badge } from "../../../shared/index";
import { Card } from "../../../shared/index";

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <Card className="blog-card">
      <div className="project-card__meta">
        <Badge>{formatMonthDate(blog.published_at)}</Badge>
        <span>{blog.reading_time}</span>
      </div>
      <h3>{blog.title}</h3>
      <p>{blog.excerpt}</p>
      <p className="muted">{formatStack(blog.tags)}</p>
      <Link className="text-link" to={`/blog/${blog.slug}`}>
        Read article
      </Link>
    </Card>
  );
}

