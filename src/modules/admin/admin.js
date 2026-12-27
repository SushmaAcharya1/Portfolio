"use strict";

(() => {
  const $ = (id) => document.getElementById(id);
  const state = {
    schema: null, config: null,
    content: null, saved: null, revision: "", token: "",
    repository: "", branch: "", section: "dashboard", busy: false, dirty: false,
    username: "", fieldId: 0, invalidFields: new Set(),
  };
  const descriptions = {
    landingPage: "Edit the introduction, research interests, and education shown on the landing page.",
    achievements: "Edit the awards, milestones, and statistics shown on the Achievements page.",
    profile: "Edit your name, location, and social links shown on the site.",
    projects: "Edit the projects shown on the public website.",
    blogs: "Edit post details and article text that appear on the website.",
    publications: "Manage research, publications, and conference presentations.",
    siteCopy: "Edit shared navigation, journey, and footer copy.",
    cv: "Upload the PDF and page images displayed on the CV page.",
  };

  function element(tag, attributes = {}, text = "") {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
      if (key === "class") node.className = value;
      else if (key === "checked" || key === "disabled" || key === "open") node[key] = value;
      else node.setAttribute(key, value);
    }
    if (text !== "") node.textContent = text;
    return node;
  }
  function button(label, handler, className = "secondary") {
    const node = element("button", { type: "button", class: className }, label);
    node.addEventListener("click", handler);
    return node;
  }
  function notice(message, error = false, href = "") {
    $("notice").replaceChildren(document.createTextNode(message));
    $("notice").className = "notice" + (error ? " error" : "");
    $("notice").hidden = !message;
    if (href) {
      $("notice").append(element("a", { href, target: "_blank", rel: "noopener noreferrer" }, "View progress ↗"));
    }
  }
  function markDirty() {
    state.dirty = JSON.stringify(state.content) !== state.saved || state.invalidFields.size > 0;
    $("save").disabled = state.busy || !state.dirty || state.invalidFields.size > 0;
    $("save-state").textContent = state.invalidFields.size ? "Fix invalid JSON" : state.dirty ? "Unsaved changes" : "All changes saved";
  }
  function getAt(path) { return path.reduce((value, key) => value[key], state.content); }
  function getSchemaAt(path) { return path.reduce((schema, key) => schema.fields[key], state.schema); }
  function setAt(path, value) {
    const parent = getAt(path.slice(0, -1));
    parent[path.at(-1)] = value;
    markDirty();
  }
  function validateShape(value, schema, path = "Content") {
    if (schema.type === "object") {
      if (!value || Array.isArray(value) || typeof value !== "object" ||
          Object.keys(value).sort().join("|") !== Object.keys(schema.fields).sort().join("|")) {
        throw new Error(`${path}: this backup does not match the portfolio’s content format.`);
      }
      for (const [key, child] of Object.entries(schema.fields)) validateShape(value[key], child, `${path} / ${child.label}`);
    } else if (schema.type === "json") {
      if (value === null || typeof value !== "object") throw new Error(`${path}: enter a JSON object or list.`);
      if (JSON.stringify(value).length > 2_000_000) throw new Error(`${path}: this section is too large.`);
    } else {
      throw new Error(`${path}: the editor has an unsupported content type.`);
    }
  }
  function validateDocument() {
    validateShape(state.content, state.schema);
    for (const group of ["projects", "blogs"]) {
      if (!Array.isArray(state.content[group])) throw new Error(`${group}: enter a JSON list.`);
      const seen = new Set();
      for (const item of state.content[group]) {
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || item.slug.length > 100) {
          throw new Error(`${item.title || group}: URL names must use lowercase letters, numbers, and hyphens.`);
        }
        if (seen.has(item.slug)) throw new Error(`${group}: the URL name "${item.slug}" is already used.`);
        seen.add(item.slug);
      }
    }
    if (state.invalidFields.size) throw new Error("Fix the invalid JSON section before saving.");
    if (new TextEncoder().encode(JSON.stringify(state.content)).length > 2_000_000) throw new Error("The content file is too large.");
  }
  async function github(path, options = {}) {
    const response = await fetch("https://api.github.com" + path, {
      ...options, cache: "no-store",
      headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + state.token, "X-GitHub-Api-Version": "2022-11-28", ...(options.body ? { "Content-Type": "application/json" } : {}) },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 409) throw new Error("Someone else changed this content. Export your unsaved work, then reload before saving.");
      if (response.status === 401) throw new Error("Your GitHub token is invalid or expired. Sign out and use a new token.");
      if (response.status === 403) throw new Error("GitHub did not allow this action. Check the token’s Contents write permission and the branch’s protection rules.");
      if (response.status === 404) throw new Error("The repository or portfolio content file was not found. Check the repository and give the token access to it.");
      throw new Error(result.message || "GitHub could not complete the request.");
    }
    return result;
  }
  const repositoryPath = () => "/repos/" + state.repository.split("/").map(encodeURIComponent).join("/");
  function decode64(value) {
    return new TextDecoder().decode(Uint8Array.from(atob(value.replace(/\s/g, "")), (ch) => ch.charCodeAt(0)));
  }
  function encode64(value) {
    const bytes = new TextEncoder().encode(value);
    let result = "";
    for (let i = 0; i < bytes.length; i += 16384) result += String.fromCharCode(...bytes.subarray(i, i + 16384));
    return btoa(result);
  }
  async function loadContent() {
    let file = await github(repositoryPath() + "/contents/" + state.config.contentPath + "?ref=" + encodeURIComponent(state.branch));
    state.revision = file.sha;
    if (file.encoding !== "base64") file = await github(repositoryPath() + "/git/blobs/" + file.sha);
    state.content = JSON.parse(decode64(file.content));
    state.invalidFields.clear();
    validateDocument();
    state.saved = JSON.stringify(state.content);
    state.dirty = false;
    showStudio();
  }
  async function save() {
    if (state.busy || !state.dirty) return;
    state.busy = true; $("save").disabled = true; $("save").textContent = "Saving…";
    try {
      validateDocument();
      const snapshot = JSON.stringify(state.content);
      const result = await github(repositoryPath() + "/contents/" + state.config.contentPath, {
        method: "PUT", body: { message: "Update portfolio content", content: encode64(JSON.stringify(JSON.parse(snapshot), null, 2) + "\n"), sha: state.revision, branch: state.branch },
      });
      state.revision = result.content.sha;
      notice("Changes saved to GitHub. The Pages workflow will rebuild the public site; check its status before sharing.", false, "https://github.com/" + state.repository + "/actions");
      state.saved = snapshot;
      renderNavigation();
    } catch (error) { notice(error.message, true); }
    finally { state.busy = false; $("save").textContent = "Save changes"; markDirty(); }
  }
  function field(schema, path, initial) {
    const wrapper = element("div", { class: "field field-wide" });
    const id = "edit-field-" + ++state.fieldId;
    wrapper.append(element("label", { for: id }, schema.label));
    const input = element("textarea", { id, rows: "20", spellcheck: "false" });
    const pathKey = JSON.stringify(path);
    input.value = JSON.stringify(initial, null, 2);
    input.addEventListener("input", () => {
      try {
        const value = JSON.parse(input.value);
        validateShape(value, schema, schema.label);
        state.invalidFields.delete(pathKey);
        input.removeAttribute("aria-invalid");
        setAt(path, value);
      } catch {
        state.invalidFields.add(pathKey);
        input.setAttribute("aria-invalid", "true");
        markDirty();
      }
    });
    wrapper.append(input, element("p", { class: "help" }, "Edit this section as JSON. Save is disabled until the JSON is valid."));
    return wrapper;
  }
  function renderNavigation() {
    const nav = $("section-nav"); nav.replaceChildren();
    const entries = [["dashboard", "Overview"], ...state.schema.sections.map(({ id, label }) => [id, label])];
    for (const [key, label] of entries) {
      const node = button(label, () => { state.section = key; renderNavigation(); renderEditor(); $("editor").focus(); }, "section-button");
      if (key === state.section) node.setAttribute("aria-current", "page");
      const section = state.schema.sections.find((item) => item.id === key);
      if (section?.path) {
        const value = getAt(section.path);
        if (Array.isArray(value)) node.append(element("span", { class: "section-count" }, value.length));
      }
      nav.append(node);
    }
  }
  function renderEditor() {
    const main = $("editor"); main.replaceChildren(); state.fieldId = 0;
    const heading = element("div", { class: "page-heading" });
    if (state.section === "dashboard") {
      const profile = state.content.profile || {};
      const about = state.content.content?.aboutPage || {};
      const homepageIntro = Array.isArray(about.heroParagraphs) ? about.heroParagraphs[0] : "";
      const education = Array.isArray(about.educationJourney) ? about.educationJourney : [];
      const currentStudy = education.at(-1);
      const blogs = Array.isArray(state.content.blogs) ? state.content.blogs : [];
      const latestBlog = [...blogs].sort((a, b) => String(b.published_at || "").localeCompare(String(a.published_at || "")))[0];

      heading.append(element("p", { class: "eyebrow" }, "Your portfolio"), element("h1", {}, profile.name || "Website overview"), element("p", {}, profile.location || "Current content from your website"));
      const stats = element("div", { class: "dashboard-grid" });
      for (const [count, label] of [
        [state.content.projects.length, "Projects"],
        [state.content.publications.length, "Publications"],
        [blogs.length, "Blog posts"],
        [Array.isArray(profile.social_links) ? profile.social_links.length : 0, "Social links"],
      ]) {
        const card = element("div", { class: "stat-card" }); card.append(element("strong", {}, count), element("p", {}, label)); stats.append(card);
      }
      const welcome = element("section", { class: "welcome-panel" });
      welcome.append(element("h2", {}, "Homepage introduction"));
      if (homepageIntro) welcome.append(element("p", {}, homepageIntro));
      const details = element("div", { class: "dashboard-details" });
      if (currentStudy) {
        const study = element("div", { class: "dashboard-detail" });
        study.append(element("span", { class: "eyebrow" }, "Current education"), element("strong", {}, currentStudy.stage || ""), element("p", {}, [currentStudy.institution, currentStudy.detail].filter(Boolean).join(" · ")));
        details.append(study);
      }
      if (latestBlog) {
        const latest = element("div", { class: "dashboard-detail" });
        latest.append(element("span", { class: "eyebrow" }, "Latest post"), element("strong", {}, latestBlog.title || "Untitled post"), element("p", {}, latestBlog.published_at || ""));
        details.append(latest);
      }
      if (details.childElementCount) welcome.append(details);
      welcome.append(element("p", {}, "Choose a section to edit. Saving commits the content to GitHub and starts a new Pages build."));
      const actions = element("div", { class: "button-row" });
      actions.append(
        button("Manage blog posts", () => { state.section = "blogs"; renderNavigation(); renderEditor(); }, "primary"),
        button("Manage achievements", () => { state.section = "achievements"; renderNavigation(); renderEditor(); }),
        button("Manage publications", () => { state.section = "publications"; renderNavigation(); renderEditor(); }),
        button("Edit my profile", () => { state.section = "profile"; renderNavigation(); renderEditor(); }),
      );
      welcome.append(actions); main.append(heading, stats, welcome);
    } else {
      const section = state.schema.sections.find((item) => item.id === state.section);
      heading.append(element("p", { class: "eyebrow" }, "Content editor"), element("h1", {}, section.label), element("p", {}, descriptions[state.section] || ""));
      if (section.action === "cv-upload") {
        const repository = state.repository.split("/").map(encodeURIComponent).join("/");
        const uploadUrl = `https://github.com/${repository}/upload/${encodeURIComponent(state.branch)}/public`;
        const upload = element("a", { class: "primary cv-upload-link", href: uploadUrl, target: "_blank", rel: "noopener noreferrer" }, "Upload CV files in GitHub ↗");
        const files = element("ul", { class: "cv-file-list" });
        for (const filename of ["CV_Ssushma_Acharya.pdf", "CV_page_1.png", "CV_page_2.png"]) files.append(element("li", {}, filename));
        main.append(heading, element("p", {}, "Upload replacement files to the public folder. Keep the filenames listed below so the CV page can display them."), files, upload);
      } else {
        main.append(heading, field(getSchemaAt(section.path), section.path, getAt(section.path)));
      }
    }
    markDirty();
  }
  function showStudio() {
    $("login-screen").hidden = true; $("studio").hidden = false;
    $("identity").textContent = state.username;
    $("connection-label").textContent = "GitHub · " + state.repository + " / " + state.branch;
    renderNavigation(); renderEditor();
  }
  async function signOut() {
    if (state.dirty && !confirm("Sign out and discard unsaved changes?")) return;
    state.token = ""; state.content = null; state.saved = null; state.dirty = false; state.invalidFields.clear();
    $("editor").replaceChildren(); $("section-nav").replaceChildren();
    $("studio").hidden = true; $("login-screen").hidden = false;
    $("github-token").value = ""; $("notice").hidden = true;
    await initialiseLogin();
  }
  async function initialiseLogin() {
    $("login-error").textContent = ""; $("login-form").hidden = true;
    $("github-fields").hidden = false;
    if (location.protocol !== "https:") {
      $("login-title").textContent = "Use HTTPS to log in.";
      $("login-description").textContent = "Open the secure GitHub Pages URL to use the online editor.";
      return;
    }
    $("login-title").textContent = "Connect to GitHub.";
    $("login-description").textContent = "Sign in with a repository access token to manage your hosted portfolio.";
    $("repository").value = state.config.repository; $("branch").value = state.config.branch;
    $("github-token").required = true;
    $("login-submit").textContent = "Connect securely";
    $("connection-help").textContent = "Saving commits the public content file to this repository and starts a Pages rebuild. Everything in this file is visible on the website.";
    $("login-form").hidden = false;
  }

  $("login-form").addEventListener("submit", async event => {
    event.preventDefault(); $("login-submit").disabled = true; $("login-error").textContent = "";
    try {
      state.repository = $("repository").value.trim(); state.branch = $("branch").value.trim();
      if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(state.repository) || !state.branch) throw new Error("Enter a repository as owner/name and a branch.");
      state.token = $("github-token").value.trim(); $("github-token").value = "";
      const identity = await github("/user"); state.username = identity.login;
      await github(repositoryPath());
      await loadContent();
    } catch (error) { state.token = ""; $("login-error").textContent = error.message; }
    finally { $("login-submit").disabled = false; }
  });
  $("save").addEventListener("click", save);
  $("logout").addEventListener("click", signOut);
  $("reload").addEventListener("click", async () => {
    if (state.dirty && !confirm("Discard unsaved edits and reload the saved content?")) return;
    try { await loadContent(); notice("Saved content reloaded."); } catch (error) { notice(error.message, true); }
  });
  $("export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.content, null, 2) + "\n"], { type: "application/json" });
    const url = URL.createObjectURL(blob); const anchor = element("a", { href: url, download: "portfolio-content-backup.json" });
    anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  $("import-file").addEventListener("change", async event => {
    const file = event.target.files[0];
    try {
      if (!file || file.size > 2_000_000) throw new Error("Choose a content backup smaller than 2 MB.");
      const content = JSON.parse(await file.text());
      validateShape(content, state.schema);
      if (!confirm("Replace the editor content with this backup? Save changes to apply it to the website.")) return;
      state.content = content; state.invalidFields.clear(); markDirty(); renderNavigation(); renderEditor(); notice("Backup imported into the editor. Review it, then save.");
    } catch (error) { notice(error.message, true); }
    finally { event.target.value = ""; }
  });
  addEventListener("beforeunload", event => { if (state.dirty) { event.preventDefault(); event.returnValue = ""; } });
  addEventListener("keydown", event => { if ((event.ctrlKey || event.metaKey) && event.key === "s" && state.content) { event.preventDefault(); save(); } });
  Promise.all([fetch("schema.json", { cache: "no-store" }).then(r => r.json()), fetch("config.json", { cache: "no-store" }).then(r => r.json())])
    .then(async ([schema, config]) => { state.schema = schema; state.config = config; await initialiseLogin(); })
    .catch(() => { $("login-description").textContent = "The admin files could not be loaded. Refresh the page or check that the full admin folder is present."; });
})();
