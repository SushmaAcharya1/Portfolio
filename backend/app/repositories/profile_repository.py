from app.models.profile import Profile, SocialLink


class ProfileRepository:
    def get(self) -> Profile:
        return Profile(
            name="Sushma",
            title="Computer Engineer | Computational Social Science Researcher",
            location="Kathmandu, Nepal",
            summary=(
                "I am a computer engineer with experience across academic research, data analytics, backend "
                "development, and applied AI. My current focus is computational social science research, using data "
                "and technology to understand people, behavior, and society."
            ),
            email="hello@sushma.dev",
            availability="Open to computational social science research and data-focused collaborations.",
            highlights=[
                "Combines research discipline with analytical and computational methods.",
                "Connects backend understanding with data-driven inquiry into digital behavior.",
                "Interested in computational social science, AI, and research workflows.",
            ],
            social_links=[
                SocialLink(label="GitHub", url="https://github.com/"),
                SocialLink(label="LinkedIn", url="https://www.linkedin.com/in/sushmaacharyaa/"),
                SocialLink(label="Email", url="mailto:hello@sushma.dev"),
            ],
        )
