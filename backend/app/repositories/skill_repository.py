from app.models.skill import SkillCategory, SkillItem


class SkillRepository:
    def list(self) -> list[SkillCategory]:
        return [
            SkillCategory(
                name="Programming and Backend",
                description="Engineering foundations for building data and research workflows.",
                items=[
                    SkillItem(name="Python", level=84),
                    SkillItem(name="FastAPI", level=80),
                    SkillItem(name="SQL", level=78),
                    SkillItem(name="Git and GitHub", level=75),
                ],
            ),
            SkillCategory(
                name="AI, Data, and Research",
                description="A blend of research discipline, analytics, and curiosity about AI-assisted workflows.",
                items=[
                    SkillItem(name="Data Analytics", level=82),
                    SkillItem(name="Machine Learning", level=74),
                    SkillItem(name="Research Writing", level=86),
                    SkillItem(name="Data Visualization", level=72),
                ],
            ),
            SkillCategory(
                name="Tools and Workflow",
                description="Practical tools I use for analysis, project work, and research.",
                items=[
                    SkillItem(name="Jupyter", level=80),
                    SkillItem(name="VS Code", level=88),
                    SkillItem(name="Pandas", level=82),
                    SkillItem(name="Scikit-learn", level=74),
                ],
            ),
        ]
