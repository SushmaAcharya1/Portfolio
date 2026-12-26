from typing import Optional

from app.models.blog import Blog


class BlogRepository:
    def list(self) -> list[Blog]:
        return [
            Blog(
                title="From Engineering to Computational Social Science",
                slug="engineering-to-computational-social-science",
                excerpt=(
                    "How computer engineering, data analytics, and academic research led me to my current focus."
                ),
                content=(
                    "My path through computer engineering, data analytics, backend development, and academic research "
                    "has brought me to computational social science. I am interested in how data and technology can "
                    "help us understand people, behavior, and society."
                ),
                published_at="2026-06-18",
                reading_time="5 min read",
                tags=["Computational Social Science", "Research", "Career"],
            ),
            Blog(
                title="What Research Taught Me About Digital Behavior",
                slug="research-and-digital-behavior",
                excerpt=(
                    "Research has taught me to notice patterns, question assumptions, and interpret evidence in context."
                ),
                content=(
                    "Studying digital behavior takes more than collecting data. Research questions need context, "
                    "careful interpretation, and clear communication. My academic work has strengthened these habits "
                    "and continues to shape the questions I want to explore."
                ),
                published_at="2026-05-29",
                reading_time="4 min read",
                tags=["Research", "Digital Behavior", "Social Science"],
            ),
            Blog(
                title="Backend Data for Social Research",
                slug="backend-data-social-research",
                excerpt=(
                    "Backend experience gives me a useful perspective on how information is structured and moved."
                ),
                content=(
                    "Working with APIs, databases, and data workflows has given me a practical engineering foundation. "
                    "I am interested in connecting that foundation with social research, where thoughtful data "
                    "structures and computational methods can help answer questions about people and society."
                ),
                published_at="2026-05-06",
                reading_time="4 min read",
                tags=["Backend", "Research", "Data"],
            ),
            Blog(
                title="Connecting Engineering, Data, and Research",
                slug="engineering-data-research",
                excerpt=(
                    "A portfolio can show how technical experience and research interests connect over time."
                ),
                content=(
                    "Computer engineering, data analytics, and academic research each shaped how I approach new "
                    "questions. My current focus in computational social science brings these interests together to "
                    "study people, behavior, and technology."
                ),
                published_at="2026-04-21",
                reading_time="5 min read",
                tags=["Portfolio", "Research", "Career"],
            ),
        ]

    def get_by_slug(self, slug: str) -> Optional[Blog]:
        return next((blog for blog in self.list() if blog.slug == slug), None)
