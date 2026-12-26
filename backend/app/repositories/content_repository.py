import json
import sqlite3
from copy import deepcopy
from dataclasses import asdict, is_dataclass
from pathlib import Path
from threading import Lock
from typing import Any, Optional

from app.db.session import DatabaseBackend, get_session
from app.repositories.blog_repository import BlogRepository
from app.repositories.experience_repository import ExperienceRepository
from app.repositories.profile_repository import ProfileRepository
from app.repositories.project_repository import ProjectRepository
from app.repositories.publication_repository import PublicationRepository
from app.repositories.skill_repository import SkillRepository

CONTENT_KEYS = (
    "profile",
    "aboutPage",
    "projects",
    "publications",
    "experience",
    "skills",
    "blogs",
    "achievements",
    "siteCopy",
)

PUBLIC_CONTENT_KEYS = ("aboutPage", "achievements", "siteCopy")
CONTENT_CHANGE_CHANNEL = "portfolio_content_changed"
LEGACY_SQLITE_PATH = Path(__file__).resolve().parents[2] / "data" / "portfolio.db"
CREATE_CONTENT_TABLE_SQL: dict[DatabaseBackend, str] = {
    "sqlite": """
    CREATE TABLE IF NOT EXISTS content_sections (
        section TEXT PRIMARY KEY,
        content TEXT NOT NULL,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
    """,
    "postgresql": """
    CREATE TABLE IF NOT EXISTS content_sections (
        section TEXT PRIMARY KEY,
        content JSONB NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
    """,
}
CREATE_NOTIFY_FUNCTION_SQL = """
CREATE OR REPLACE FUNCTION notify_content_section_change()
RETURNS trigger AS $$
BEGIN
    PERFORM pg_notify(
        'portfolio_content_changed',
        json_build_object(
            'section', COALESCE(NEW.section, OLD.section),
            'operation', TG_OP,
            'updatedAt', CURRENT_TIMESTAMP
        )::text
    );
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql
"""
CREATE_NOTIFY_TRIGGER_SQL = """
DROP TRIGGER IF EXISTS content_sections_notify_change ON content_sections;
CREATE TRIGGER content_sections_notify_change
AFTER INSERT OR UPDATE OR DELETE ON content_sections
FOR EACH ROW EXECUTE FUNCTION notify_content_section_change();
"""
UPSERT_CONTENT_SECTION_SQL: dict[DatabaseBackend, str] = {
    "sqlite": """
    INSERT INTO content_sections (section, content)
    VALUES (?, ?)
    ON CONFLICT(section) DO UPDATE SET
        content = excluded.content,
        updated_at = CURRENT_TIMESTAMP
    """,
    "postgresql": """
    INSERT INTO content_sections (section, content)
    VALUES (%s, %s::jsonb)
    ON CONFLICT(section) DO UPDATE SET
        content = EXCLUDED.content,
        updated_at = NOW()
    """,
}
SELECT_CONTENT_SECTION_SQL: dict[DatabaseBackend, str] = {
    "sqlite": "SELECT content FROM content_sections WHERE section = ?",
    "postgresql": "SELECT content::text AS content FROM content_sections WHERE section = %s",
}
SELECT_LATEST_UPDATE_SQL: dict[DatabaseBackend, str] = {
    "sqlite": "SELECT MAX(updated_at) AS updated_at FROM content_sections",
    "postgresql": "SELECT MAX(updated_at)::text AS updated_at FROM content_sections",
}


def _statement_for(backend: DatabaseBackend, statements: dict[DatabaseBackend, str]) -> str:
    return statements[backend]


def _serialize(value: Any) -> Any:
    if is_dataclass(value):
        return asdict(value)

    if isinstance(value, list):
        return [_serialize(item) for item in value]

    if isinstance(value, dict):
        return {key: _serialize(item) for key, item in value.items()}

    return deepcopy(value)


def _build_default_content() -> dict[str, Any]:
    return {
        "profile": _serialize(ProfileRepository().get()),
        "aboutPage": {
            "introTitle": "A learning journey built through resilience, scholarships, and steady technical growth.",
            "introDescription": (
                "Coming from a full Nepali-medium background, every academic step asked me to adapt faster, work "
                "harder, and keep believing that progress could still be earned. That climb shaped not just my "
                "grades, but also the discipline, humility, and persistence I now bring into engineering and "
                "research."
            ),
            "currentDirectionLabel": "Current direction",
            "currentDirectionText": (
                "My current focus is computational social science research, building on computer engineering, data "
                "analytics, backend development, and applied AI."
            ),
            "introHighlights": [
                {
                    "label": "SEE",
                    "value": "3.30 GPA",
                    "detail": "Batch topper at Kudule Ma. Vi in 2015.",
                },
                {
                    "label": "+2 comeback",
                    "value": "2.66 -> 3.29",
                    "detail": "Recovered from an early struggle in science and finished among the top 3 in class.",
                },
                {
                    "label": "Bachelor's",
                    "value": "3.64 Distinction",
                    "detail": "Class topper, Pokhara University scholarship recipient, and major project award winner.",
                },
                {
                    "label": "Master's",
                    "value": "Full Scholarship",
                    "detail": "Started MSc CS in June 2025 at NCIT with a full Pokhara University scholarship.",
                },
            ],
            "skillsEyebrow": "Strengths",
            "skillsTitle": "Technical skills and human strengths that shape how I learn, build, and research.",
            "skillsDescription": (
                "I rely on both sides of the toolkit: practical technical ability for systems work, and "
                "non-technical strengths that help me stay steady, collaborative, and thoughtful under pressure."
            ),
            "skillGroups": [
                {
                    "title": "Technical DNA",
                    "description": (
                        "Tools and capabilities I use across backend development, data analysis, and research."
                    ),
                    "icon": "code",
                    "tone": "blue",
                    "items": [
                        "SQL",
                        "Python",
                        "FastAPI",
                        "React",
                        "TypeScript",
                        "Pandas",
                        "Scikit-learn",
                        "Research Methods",
                        "Data Analysis",
                        "Git & GitHub",
                    ],
                },
                {
                    "title": "Human Strengths",
                    "description": (
                        "Personal qualities strengthened by academic transition, research, teamwork, and long-term "
                        "self-driven growth."
                    ),
                    "icon": "users",
                    "tone": "violet",
                    "items": [
                        "Analytical Thinking",
                        "Resilience",
                        "Adaptability",
                        "Documentation",
                        "Communication",
                        "Presentation",
                        "Collaboration",
                        "Leadership",
                        "Time Management",
                        "Curiosity",
                        "Consistency",
                        "Ownership",
                    ],
                },
            ],
            "heroEyebrow": "About me",
            "heroTitleLead": "Every opportunity I've earned began with learning how",
            "heroTitleAccent": "to adapt.",
            "heroParagraphs": [
                (
                    "My journey into software engineering wasn't defined by shortcuts or perfect conditions. "
                    "Growing up with a full Nepali-medium education meant that every new academic stage demanded "
                    "extra effort, especially while transitioning into science and engineering. Rather than seeing "
                    "those challenges as limitations, they became the foundation of how I approach learning today: "
                    "patiently, consistently, and with curiosity."
                ),
                (
                    "Those experiences eventually led me toward computer engineering, academic research, backend "
                    "development, and computational social science, where I use data and technology to understand "
                    "people, behavior, and society."
                ),
            ],
            "heroPathway": [
                {
                    "title": "Learning",
                    "subtitle": "Building strong foundations",
                    "icon": "book",
                    "tone": "blue",
                },
                {
                    "title": "Engineering",
                    "subtitle": "Solving problems with code",
                    "icon": "code",
                    "tone": "green",
                },
                {
                    "title": "Research",
                    "subtitle": "Exploring, analyzing and discovering",
                    "icon": "search",
                    "tone": "violet",
                },
                {
                    "title": "Computational Social Science",
                    "subtitle": "Understanding people and society through data",
                    "icon": "search",
                    "tone": "amber",
                },
            ],
            "educationEyebrow": "Journey",
            "educationTitle": "My Academic Journey",
            "educationDescription": "A story of growth, resilience, and consistent progress.",
            "educationJourney": [
                {
                    "year": "2015",
                    "stage": "SEE",
                    "institution": "Kudule Ma. Vi",
                    "detail": "Completed SEE with a 3.30 GPA and finished as batch topper.",
                    "outcome": "Batch Topper",
                    "highlights": ["3.30 GPA"],
                    "icon": "trophy",
                    "tone": "blue",
                },
                {
                    "year": "2017",
                    "stage": "+2 Science",
                    "institution": "Kaski Modernized Academy",
                    "detail": "From 2.66 GPA in grade 11 to 3.29 GPA in grade 12 and graduated among top 3.",
                    "outcome": "Top 3 in Class",
                    "highlights": ["2.66 in Grade 11", "3.29 in Grade 12"],
                    "icon": "leaf",
                    "tone": "green",
                },
                {
                    "year": "2024",
                    "stage": "B.E. in Computer Engineering",
                    "institution": "Everest Engineering College",
                    "detail": (
                        "Completed with 3.64 GPA in distinction, PU scholarship, class topper, and major project "
                        "award."
                    ),
                    "outcome": "Distinction & Class Topper",
                    "highlights": ["3.64 GPA", "PU Scholarship", "Major Project Award"],
                    "icon": "cap",
                    "tone": "violet",
                },
                {
                    "year": "2025 - Present",
                    "stage": "MSc Computer Science",
                    "institution": "Nepal College of Information Technology",
                    "detail": "Started master's in June 2025 with a full Pokhara University scholarship.",
                    "outcome": "Full Scholarship",
                    "highlights": ["Started June 2025", "PU Scholarship"],
                    "icon": "star",
                    "tone": "amber",
                },
            ],
            "lessonTitle": "What Each Stage Taught Me",
            "lessonItems": [
                {
                    "eyebrow": "School",
                    "title": "Discipline",
                    "description": "Consistency and daily effort matter more than talent.",
                    "icon": "school",
                    "tone": "blue",
                },
                {
                    "eyebrow": "Engineering",
                    "title": "Systems Thinking",
                    "description": "Understanding how complex systems are designed, built, and maintained.",
                    "icon": "code",
                    "tone": "green",
                },
                {
                    "eyebrow": "Research",
                    "title": "Analytical Thinking",
                    "description": "Investigating problems with evidence, not assumptions, drives meaningful results.",
                    "icon": "search",
                    "tone": "violet",
                },
                {
                    "eyebrow": "Research",
                    "title": "Attention to Detail",
                    "description": "Every edge case is an opportunity to improve someone's experience.",
                    "icon": "shield",
                    "tone": "amber",
                },
            ],
            "nextTitle": "What I'm Building Next",
            "nextSteps": [
                {
                    "title": "Computational Social Science",
                    "description": "Using data and technology to study people, behavior, and society.",
                    "icon": "search",
                    "tone": "blue",
                },
                {
                    "title": "AI and Data Analysis",
                    "description": "Exploring how computational methods can support thoughtful, evidence-based research.",
                    "icon": "chart",
                    "tone": "green",
                },
                {
                    "title": "Research & Growth",
                    "description": (
                        "Continuing my master's journey while connecting engineering, data, and research."
                    ),
                    "icon": "chart",
                    "tone": "violet",
                },
            ],
            "quoteLead": "Technology is more meaningful when it helps us understand people, not just process data.",
            "quoteAccent": "",
        },
        "projects": _serialize(ProjectRepository().list()),
        "publications": _serialize(PublicationRepository().list()),
        "experience": _serialize(ExperienceRepository().list()),
        "skills": _serialize(SkillRepository().list()),
        "blogs": _serialize(BlogRepository().list()),
        "achievements": {
            "eyebrow": "Achievements",
            "title": "Milestones that shape my journey",
            "description": (
                "A collection of achievements, recognitions, and accomplishments that reflect my dedication to "
                "learning, research, and creating impact."
            ),
            "filters": [
                "All Achievements",
                "Research",
                "Academic",
                "Professional",
                "Leadership",
                "Community",
            ],
            "stats": [
                {
                    "icon": "medal",
                    "label": "Major Achievements",
                    "value": "06+",
                },
                {
                    "icon": "cap",
                    "label": "Scholarships",
                    "value": "02",
                },
                {
                    "icon": "book",
                    "label": "Published Paper",
                    "value": "01",
                },
                {
                    "icon": "mic",
                    "label": "Conference Talk",
                    "value": "01",
                },
            ],
            "entries": [
                {
                    "description": (
                        'Published a research paper on "Social Media, Loneliness and Social Comparison" in an '
                        "international journal."
                    ),
                    "filters": ["Research", "Academic"],
                    "icon": "cap",
                    "tag": "Research",
                    "title": "Published Research Paper",
                    "tone": "blue",
                    "year": "2025",
                },
                {
                    "description": "Presented my research work at the International Conference - ICESA 2025.",
                    "filters": ["Research"],
                    "icon": "mic",
                    "tag": "Research",
                    "title": "International Conference Presentation",
                    "tone": "green",
                    "year": "2025",
                },
                {
                    "description": "Graduated with a Bachelor's degree in Computer Engineering.",
                    "filters": ["Academic"],
                    "icon": "trophy",
                    "tag": "Academic",
                    "title": "Bachelor's Degree in Computer Engineering",
                    "tone": "violet",
                    "year": "2024",
                },
                {
                    "description": (
                        "Worked as a Research Assistant under Professor Shailesh Bahadur Pandey, contributing to "
                        "multiple research projects."
                    ),
                    "filters": ["Professional", "Research"],
                    "icon": "star",
                    "tag": "Professional",
                    "title": "Research Assistant",
                    "tone": "amber",
                    "year": "2023",
                },
                {
                    "description": "Received university scholarship for academic excellence.",
                    "filters": ["Academic"],
                    "icon": "medal",
                    "tag": "Academic",
                    "title": "University Scholarship Recipient",
                    "tone": "rose",
                    "year": "2022",
                },
                {
                    "description": "Coordinated multiple college events and volunteered in technical and social initiatives.",
                    "filters": ["Leadership", "Community"],
                    "icon": "people",
                    "tag": "Leadership",
                    "title": "Volunteer & Event Coordinator",
                    "tone": "cyan",
                    "year": "2021",
                },
            ],
            "quote": (
                "Every achievement is a stepping stone. I believe in continuous learning, meaningful research, and "
                "creating solutions that make a difference."
            ),
        },
        "siteCopy": {
            "navigation": {
                "brandMeta": "Computer Engineer • Researcher",
            },
            "home": {
                "heroEyebrow": "Portfolio",
                "heroPill": "Open for selected collaborations",
                "heroPrimaryAction": "Explore Projects",
                "heroSecondaryAction": "Start a Conversation",
                "heroPanelLabel": "Based in",
                "heroPanelChip": "Independent",
                "heroSignature": (
                    "My current focus is computational social science research, building on experience in computer "
                    "engineering, data analytics, backend development, and applied AI."
                ),
                "aboutEyebrow": "About",
                "aboutTitle": "Tracing the journey from computer engineering and research into computational social science.",
                "aboutNoteLabel": "Current direction",
                "highlightsEyebrow": "Snapshot",
                "highlightsTitle": "A quick view of the work so far.",
                "highlightsDescription": (
                    "The combination matters most: computer engineering, data analysis, AI, and research discipline "
                    "working together."
                ),
                "highlightsItems": [
                    {
                        "value": "1+",
                        "label": "Research publication",
                    },
                    {
                        "value": "1",
                        "label": "International presentation",
                    },
                    {
                        "value": "6+",
                        "label": "Technical projects",
                    },
                    {
                        "value": "4",
                        "label": "Experience chapters",
                    },
                    {
                        "value": "Computational",
                        "label": "Social Science Research",
                    },
                    {
                        "value": "AI • Backend • Research",
                        "label": "Supporting strengths",
                    },
                ],
                "featuredEyebrow": "Selected Work",
                "featuredTitle": "Featured work across data, AI, backend projects, and research.",
                "featuredDescription": (
                    "Selected projects showing how data analysis, engineering, and research come together in my work."
                ),
                "skillsEyebrow": "Strengths",
                "skillsTitle": "A profile shaped by backend development, analytics, and research.",
                "skillsDescription": "The technical tools and research habits I bring to questions about people and society.",
                "exploreEyebrow": "Browse the Work",
                "exploreTitle": "A personal portfolio should feel like an invitation, not a brochure.",
                "exploreDescription": (
                    "Explore the project work, research background, technical experience, or writing."
                ),
                "exploreCards": [
                    {
                        "kicker": "01",
                        "title": "Research",
                        "description": "Research and publications shaped by curiosity about people, technology, and society.",
                        "to": "/publications",
                    },
                    {
                        "kicker": "02",
                        "title": "Projects",
                        "description": (
                            "Research, analytics, backend, and portfolio work that show how the path evolved."
                        ),
                        "to": "/projects",
                    },
                    {
                        "kicker": "03",
                        "title": "Research",
                        "description": (
                            "Publications and inquiry-driven work that shaped my analytical habits."
                        ),
                        "to": "/publications",
                    },
                    {
                        "kicker": "04",
                        "title": "Writing",
                        "description": "Notes on research, AI workflows, and computational social science.",
                        "to": "/blog",
                    },
                ],
                "ctaEyebrow": "Next Step",
                "ctaTitle": "My current focus is computational social science research.",
                "ctaDescription": "I’m interested in research that uses data and technology to better understand people, behavior, and society.",
                "ctaButton": "Get in Touch",
            },
            "about": {
                "educationEyebrow": "Education",
                "educationTitle": "An engineering foundation strengthened by research and continuous learning.",
                "educationItems": [
                    {
                        "institution": "Bachelor of Computer Engineering",
                        "detail": (
                            "Built a foundation in programming, software engineering, databases, networking, and "
                            "analytical problem solving through formal engineering study."
                        ),
                    },
                    {
                        "institution": "Research and Continuous Learning",
                        "detail": (
                            "Extended that foundation through academic research, data analytics, backend projects, "
                            "and applied AI."
                        ),
                    },
                ],
                "timelineEyebrow": "Timeline",
                "timelineTitle": "Recent chapters in the work.",
                "interestsEyebrow": "Interests",
                "interestsTitle": "What I’m excited to keep exploring next.",
                "interestsItems": [
                    "Computational social science research on people, behavior, and technology.",
                    "AI-assisted work, prompt search, and data-informed research methods.",
                    "Research where analytics, engineering, and communication overlap.",
                ],
            },
            "journey": {
                "eyebrow": "Journey",
                "title": (
                    "Following the path from engineering study into research and computational social science."
                ),
                "description": (
                    "This timeline is less about job titles and more about how each chapter shaped the way I learn, "
                    "build, and investigate questions about people and technology."
                ),
                "milestones": [
                    {
                        "year": "2020",
                        "title": "Started Computer Engineering",
                        "detail": (
                            "Built the technical foundation in programming, systems thinking, software engineering, "
                            "and structured problem solving."
                        ),
                    },
                    {
                        "year": "2022",
                        "title": "Research Became a Serious Thread",
                        "detail": (
                            "Developed stronger habits around analysis, evidence, writing, and asking better "
                            "questions through academic research work."
                        ),
                    },
                    {
                        "year": "2024",
                        "title": "Graduation and Deeper Project Work",
                        "detail": (
                            "Strengthened backend, analytics, and applied AI experience through independent and "
                            "academic software projects."
                        ),
                    },
                    {
                        "year": "2025",
                        "title": "Research Presentation and Graduate Study",
                        "detail": "Presented academic research internationally and continued building my research experience.",
                    },
                    {
                        "year": "2026",
                        "title": "Focusing on Computational Social Science",
                        "detail": "Connecting computer engineering, data analysis, and AI with research on people, behavior, and society.",
                    },
                ],
            },
            "pages": {
                "projects": {
                    "eyebrow": "Projects",
                    "title": "Projects",
                    "description": "Browse by technology, topic, or project name.",
                },
                "publications": {
                    "eyebrow": "Research",
                    "title": "Published work, presentations, and evolving research interests.",
                },
                "experience": {
                    "eyebrow": "Experience",
                    "title": "A journey through engineering study, research, and backend work.",
                },
                "skills": {
                    "eyebrow": "Skills",
                    "title": "A toolkit shaped by engineering, research, analytics, and continuous learning.",
                },
                "blog": {
                    "eyebrow": "Blog",
                    "title": "Things that I learned along with",
                },
                "contact": {
                    "eyebrow": "Contact",
                    "title": "Let’s build something thoughtful.",
                    "description": "If you have a project, role, or collaboration in mind, send a note.",
                },
                "journey": {
                    "eyebrow": "Journey",
                    "title": "A timeline connecting engineering, research, and computational social science.",
                    "description": "A quick way to understand how the story has evolved over time.",
                },
                "achievements": {
                    "eyebrow": "Achievements",
                    "title": "Recognition, milestones, and markers of steady progress.",
                    "description": "A focused view of academic, research, and professional milestones.",
                },
            },
            "footer": {
                "title": "Sushma Portfolio",
                "copyright": "All rights reserved.",
            },
        },
    }


class ContentRepository:
    def __init__(self) -> None:
        self._lock = Lock()

    def initialize(self) -> None:
        self._ensure_database()

    def list_keys(self) -> tuple[str, ...]:
        return CONTENT_KEYS

    def exists(self, section: str) -> bool:
        return section in CONTENT_KEYS

    def _serialize_content(self, value: Any) -> str:
        return json.dumps(value, ensure_ascii=False)

    def _load_legacy_sqlite_content(self) -> dict[str, Any]:
        if not LEGACY_SQLITE_PATH.exists():
            return {}

        with sqlite3.connect(LEGACY_SQLITE_PATH) as connection:
            connection.row_factory = sqlite3.Row
            table_exists = connection.execute(
                """
                SELECT name
                FROM sqlite_master
                WHERE type = 'table' AND name = 'content_sections'
                """
            ).fetchone()

            if table_exists is None:
                return {}

            rows = connection.execute("SELECT section, content FROM content_sections").fetchall()

        return {row["section"]: json.loads(row["content"]) for row in rows}

    def _build_seed_content(self, backend: DatabaseBackend) -> dict[str, Any]:
        seed_content = _build_default_content()

        if backend != "postgresql":
            return seed_content

        for section, value in self._load_legacy_sqlite_content().items():
            if section in CONTENT_KEYS:
                seed_content[section] = value

        return seed_content

    def _ensure_database(self) -> None:
        with self._lock:
            with get_session() as session:
                seed_content = self._build_seed_content(session.backend)
                session.execute(_statement_for(session.backend, CREATE_CONTENT_TABLE_SQL))

                if session.backend == "postgresql":
                    session.execute(CREATE_NOTIFY_FUNCTION_SQL)
                    session.execute(CREATE_NOTIFY_TRIGGER_SQL)

                existing_sections = {
                    row["section"]
                    for row in session.fetchall("SELECT section FROM content_sections")
                }
                missing_sections = [
                    (section, self._serialize_content(seed_content[section]))
                    for section in CONTENT_KEYS
                    if section not in existing_sections
                ]

                if missing_sections:
                    session.executemany(_statement_for(session.backend, UPSERT_CONTENT_SECTION_SQL), missing_sections)

                session.commit()

    def _read_section(self, section: str) -> Any:
        with get_session() as session:
            row = session.fetchone(
                _statement_for(session.backend, SELECT_CONTENT_SECTION_SQL),
                (section,),
            )

        if row is None:
            return self.reset(section)

        return json.loads(row["content"])

    def _write_section(self, section: str, value: Any) -> Any:
        serialized_value = self._serialize_content(value)

        with self._lock:
            with get_session() as session:
                session.execute(
                    _statement_for(session.backend, UPSERT_CONTENT_SECTION_SQL),
                    (section, serialized_value),
                )
                session.commit()

        return deepcopy(value)

    def get(self, section: str) -> Any:
        if not self.exists(section):
            raise KeyError(section)

        self._ensure_database()
        return self._read_section(section)

    def get_public_content(self) -> dict[str, Any]:
        self._ensure_database()
        return {section: self._read_section(section) for section in PUBLIC_CONTENT_KEYS}

    def get_all(self) -> dict[str, Any]:
        self._ensure_database()
        return {section: self._read_section(section) for section in CONTENT_KEYS}

    def get_latest_update_marker(self) -> Optional[str]:
        self._ensure_database()

        with get_session() as session:
            row = session.fetchone(_statement_for(session.backend, SELECT_LATEST_UPDATE_SQL))

        if row is None:
            return None

        return row["updated_at"]

    def update(self, section: str, value: Any) -> Any:
        if not self.exists(section):
            raise KeyError(section)

        self._ensure_database()
        return self._write_section(section, value)

    def reset(self, section: str) -> Any:
        if not self.exists(section):
            raise KeyError(section)

        self._ensure_database()
        defaults = _build_default_content()
        return self._write_section(section, defaults[section])

    def reset_all(self) -> dict[str, Any]:
        defaults = _build_default_content()
        self._ensure_database()

        with self._lock:
            with get_session() as session:
                session.executemany(
                    _statement_for(session.backend, UPSERT_CONTENT_SECTION_SQL),
                    [(section, self._serialize_content(defaults[section])) for section in CONTENT_KEYS],
                )
                session.commit()

        return deepcopy(defaults)


content_repository = ContentRepository()
