from typing import Optional

from app.models.project import Project, ProjectLink


class ProjectRepository:
    def list(self) -> list[Project]:
        return [
            Project(
                title="Kidney Disease Prediction System",
                slug="kidney-disease-prediction-system",
                year="2025",
                summary="A machine learning project focused on predicting chronic kidney disease from structured clinical data.",
                description=(
                    "This project explored how data preprocessing, feature analysis, and model comparison can support "
                    "early disease prediction. It strengthened my foundation in data cleaning, evaluation, and "
                    "interpreting technical results clearly."
                ),
                status="Academic Project",
                stack=["Python", "Scikit-learn", "Pandas", "Jupyter", "Machine Learning"],
                featured=True,
                links=[
                    ProjectLink(label="Project Notes", url="https://example.com/kidney-disease-prediction"),
                    ProjectLink(label="GitHub", url="https://github.com/example/kidney-disease-prediction"),
                ],
            ),
            Project(
                title="Drug Prescription Analysis",
                slug="drug-prescription-analysis",
                year="2025",
                summary="A data analytics project studying prescription patterns, trends, and decision support possibilities.",
                description=(
                    "This work focused on analyzing structured healthcare-related data to identify meaningful "
                    "patterns, clean inconsistencies, and communicate findings through clear reporting and visual "
                    "summaries."
                ),
                status="Data Analytics Study",
                stack=["Python", "Pandas", "SQL", "Data Visualization", "Analytics"],
                featured=True,
                links=[
                    ProjectLink(label="Case Study", url="https://example.com/drug-prescription-analysis"),
                    ProjectLink(label="Repository", url="https://github.com/example/drug-prescription-analysis"),
                ],
            ),
            Project(
                title="Social Media and Well-being Research",
                slug="social-media-and-wellbeing-research",
                year="2024",
                summary="A research project examining how social media use relates to well-being, behavior, and digital habits.",
                description=(
                    "This project brought together research design, literature review, data interpretation, and "
                    "academic writing. It became a key part of my transition story by sharpening how I investigate "
                    "evidence and communicate structured findings."
                ),
                status="Published Research",
                stack=["Research Methods", "Survey Analysis", "Statistics", "Academic Writing"],
                featured=True,
                links=[
                    ProjectLink(label="Research Summary", url="https://example.com/social-media-wellbeing"),
                    ProjectLink(label="Presentation", url="https://example.com/social-media-wellbeing-presentation"),
                ],
            ),
            Project(
                title="Prompt Search Analysis",
                slug="prompt-search-analysis",
                year="2026",
                summary="An exploratory study of how people search, refine, and evaluate prompts in AI-assisted workflows.",
                description=(
                    "This ongoing inquiry examines how people search, refine, and assess prompts in AI-assisted work, "
                    "connecting computational methods with human behavior."
                ),
                status="Ongoing Research",
                stack=["Prompt Analysis", "Python", "Data Cleaning", "Visualization", "AI"],
                featured=False,
                links=[
                    ProjectLink(label="Research Notes", url="https://example.com/prompt-search-analysis"),
                ],
            ),
            Project(
                title="Portfolio Website",
                slug="portfolio-website",
                year="2026",
                summary="A personal portfolio connecting computer engineering, research, data analytics, backend development, and applied AI.",
                description=(
                    "This site connects my academic background, research work, backend experience, and current focus "
                    "in computational social science through a structured portfolio."
                ),
                status="Live Project",
                stack=["React", "TypeScript", "FastAPI", "CSS", "Vite"],
                featured=False,
                links=[
                    ProjectLink(label="Live Site", url="https://example.com/portfolio"),
                    ProjectLink(label="Source", url="https://github.com/example/portfolio-website"),
                ],
            ),
        ]

    def get_by_slug(self, slug: str) -> Optional[Project]:
        return next((project for project in self.list() if project.slug == slug), None)
