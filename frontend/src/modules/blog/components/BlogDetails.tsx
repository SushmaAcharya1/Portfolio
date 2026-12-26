import type { Blog } from "../domain/blog";
import { formatMonthDate } from "../../../shared/index";
import { Badge } from "../../../shared/index";

export function BlogDetails({ blog }: { blog: Blog }) {
  return (
    <section className="section">
      <article className="prose-card prose-card--wide">
        <div className="project-card__meta">
          <Badge>{formatMonthDate(blog.published_at)}</Badge>
          <span>{blog.reading_time}</span>
        </div>
        <h1>{blog.title}</h1>
        <p>{blog.content}</p>
      </article>
    </section>
  );
}

