import { Navigate, Route, Routes } from "react-router-dom";

import { Layout } from "./components/Layout";
import { Achievements } from "../achievements/index";
import { Blog } from "../blog/index";
import { BlogDetailsPage } from "../blog/index";
import { Contact } from "../profile/index";
import { ExperiencePage } from "../experience/index";
import { Home } from "../home/index";
import { Journey } from "../journey/index";
import { NotFound } from "./pages/NotFound";
import { ProjectDetailsPage } from "../projects/index";
import { Projects } from "../projects/index";
import { Publications } from "../publications/index";
import { SkillsPage } from "../skills/index";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />} path="/">
        <Route element={<Home />} index />
        <Route element={<Navigate replace to="/" />} path="about" />
        <Route element={<Journey />} path="journey" />
        <Route element={<Projects />} path="projects" />
        <Route element={<ProjectDetailsPage />} path="projects/:slug" />
        <Route element={<Publications />} path="research" />
        <Route element={<Publications />} path="publications" />
        <Route element={<ExperiencePage />} path="experience" />
        <Route element={<SkillsPage />} path="skills" />
        <Route element={<Achievements />} path="achievements" />
        <Route element={<Blog />} path="blog" />
        <Route element={<BlogDetailsPage />} path="blog/:slug" />
        <Route element={<Contact />} path="contact" />
      </Route>
      <Route element={<NotFound />} path="*" />
    </Routes>
  );
}
