import { Link } from "react-router-dom";

import type { Blog } from "../../types/blog";
import { formatStack } from "../../utils/formatters";
import { formatMonthDate } from "../../utils/helpers";
import { Badge } from "../common/Badge";
import { Card } from "../common/Card";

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

