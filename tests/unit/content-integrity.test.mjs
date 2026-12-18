import test, { describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { PORTFOLIO_DATA } from "../../frontend/src/data/portfolioData.js";
import { PROJECT_META, PROJECT_META_BY_SLUG } from "../../frontend/src/data/projectMeta.js";
import { PROJECT_DETAILS_DATA } from "../../frontend/src/data/projectDetailsData.js";
import { NAV_SECTIONS, SECTION_REGISTRY } from "../../frontend/src/data/sectionRegistry.js";
import { detectOffTopic, resolveAction } from "../../frontend/src/services/intentRouter.js";
import { sanitizeAssistantResponse } from "../../frontend/src/services/responseSanitizer.js";
import { UNKNOWN_INFO_REPLY } from "../../frontend/src/services/aiContext.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      results.push(...walkFiles(full));
    } else if (entry.name !== "LICENSE" && entry.name !== "README.md") {
      results.push(full);
    }
  }
  return results;
}

describe("Portfolio data, sections & slug integrity", () => {
  test("featured project slugs match across portfolioData, projectMeta, and projectDetailsData", () => {
    const portfolioSlugs = PORTFOLIO_DATA.projects.map((p) => p.slug).sort();
    const metaSlugs = PROJECT_META.map((p) => p.slug).sort();
    const detailSlugs = Object.keys(PROJECT_DETAILS_DATA).sort();
    const bySlugKeys = Object.keys(PROJECT_META_BY_SLUG).sort();

    assert.deepEqual(portfolioSlugs, ["herbix", "secretarial-audit-portal"]);
    assert.deepEqual(metaSlugs, portfolioSlugs);
    assert.deepEqual(detailSlugs, portfolioSlugs);
    assert.deepEqual(bySlugKeys, portfolioSlugs);
  });

  test("projectRegistry.js registers every featured project slug", () => {
    const registrySrc = fs.readFileSync(
      path.join(ROOT, "frontend/src/projectDetails/projectRegistry.js"),
      "utf8"
    );
    for (const project of PROJECT_META) {
      assert.ok(
        registrySrc.includes(project.slug),
        `Missing slug "${project.slug}" in projectRegistry.js`
      );
    }
  });

  test("contains expected verified facts, stats strip, perspectives, journey, and nav sections", () => {
    assert.equal(PORTFOLIO_DATA.profile.name, "Mathesh M");
    assert.equal(PORTFOLIO_DATA.profile.email, "mathesh4242@gmail.com");
    assert.equal(PORTFOLIO_DATA.profile.heroTaglineOptions.length, 3);
    assert.equal(PORTFOLIO_DATA.profile.heroTagline, PORTFOLIO_DATA.profile.heroTaglineOptions[0]);

    // Exact 4 verifiable stats
    assert.equal(PORTFOLIO_DATA.stats.length, 4);
    assert.deepEqual(
      PORTFOLIO_DATA.stats.map((s) => `${s.value}${s.suffix}`),
      ["2", "3", "5", "~40%"]
    );

    // 3 perspective tabs (Frontend / Backend / AI)
    assert.deepEqual(
      PORTFOLIO_DATA.perspectives.map((p) => p.id),
      ["frontend", "backend", "ai"]
    );

    // Skills, experience, other work, education, and dated journey
    assert.equal(PORTFOLIO_DATA.skillCategories.length, 6);
    assert.equal(PORTFOLIO_DATA.experience.length, 2);
    assert.equal(PORTFOLIO_DATA.otherProjects.length, 3);
    assert.equal(PORTFOLIO_DATA.education.length, 1);
    assert.deepEqual(
      PORTFOLIO_DATA.journey.map((j) => j.marker),
      ["2022 – 2026", "Jun 2025", "Sep 2026 – Present", "Today"]
    );

    // Primary nav labels and numbered section IDs
    assert.deepEqual(
      NAV_SECTIONS.map((s) => s.navLabel),
      ["Work", "About", "Stack", "Playground", "Contact"]
    );
    // Playground games stay strictly separate from professional experience & featured projects
    assert.equal(PORTFOLIO_DATA.projects.length, 2);
    assert.equal(PORTFOLIO_DATA.experience.length, 2);
    for (const elementId of [
      "about-section",
      "work-section",
      "how-i-build-section",
      "stack-section",
      "journey-section",
      "contact-section",
    ]) {
      assert.ok(
        SECTION_REGISTRY.some((s) => s.elementId === elementId),
        `Missing elementId "${elementId}" in SECTION_REGISTRY`
      );
    }
  });

  test("each featured project contains all required case-study text fields", () => {
    for (const [slug, detail] of Object.entries(PROJECT_DETAILS_DATA)) {
      for (const field of ["title", "overview", "problemStatement", "whatIBuilt", "role"]) {
        assert.ok(detail[field]?.length > 0, `${slug} missing ${field}`);
      }
      assert.ok(detail.features.length > 0, `${slug} missing features`);
      assert.ok(detail.stack.length > 0, `${slug} missing stack`);
      assert.ok(detail.outcome.length > 0, `${slug} missing outcome`);
    }
  });
});

describe("Repository hygiene, attribution, and secret boundaries", () => {
  test("no template demo identity, reference site identity, Discord, or client-side Cerebras secrets remain", () => {
    const forbidden =
      /zickrian|firdaus|dinus|udinus|indonesia|jakarta|cloudinary|discord|sarthak|accounts software|VITE_CEREBRAS|REACT_APP_CEREBRAS/i;

    const filesToCheck = [
      ...walkFiles(path.join(ROOT, "frontend/src")),
      ...walkFiles(path.join(ROOT, "frontend/public")),
      ...walkFiles(path.join(ROOT, "backend")),
      path.join(ROOT, "frontend/index.html"),
      path.join(ROOT, "frontend/package.json"),
      path.join(ROOT, "backend/package.json"),
      path.join(ROOT, "package.json"),
    ];

    for (const file of filesToCheck) {
      const content = fs.readFileSync(file, "utf8");
      const match = content.match(forbidden);
      assert.equal(
        match,
        null,
        `Forbidden term "${match?.[0]}" found in ${path.relative(ROOT, file)}`
      );
    }

    const srcFiles = walkFiles(path.join(ROOT, "frontend/src"));
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, "utf8");
      assert.doesNotMatch(
        content,
        /api\.cerebras\.ai|CEREBRAS_API_KEY/,
        `Direct Cerebras API reference found in frontend file ${path.relative(ROOT, file)}`
      );
    }
  });

  test("README keeps required MIT attribution and LICENSE remains present", () => {
    const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
    const license = fs.readFileSync(path.join(ROOT, "LICENSE"), "utf8");
    assert.ok(readme.includes("Based on MotionFolio by Firdaus Zickrian (MIT)."));
    assert.ok(license.includes("MIT License"));
    assert.ok(license.includes("Firdaus Zickrian"));
  });

  test(".gitignore ignores .env files and .env.example exposes only empty server CEREBRAS_API_KEY", () => {
    const gitignore = fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8");
    const envExample = fs.readFileSync(path.join(ROOT, ".env.example"), "utf8");
    assert.match(gitignore, /^\.env$/m);
    assert.match(gitignore, /^\.env\.\*$/m);
    assert.match(envExample, /^CEREBRAS_API_KEY=\s*$/m);
    assert.doesNotMatch(envExample, /^VITE_CEREBRAS_API_KEY/m);
  });

  test("vercel.json configs set build output directory and SPA rewrites", () => {
    const rootVercel = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
    assert.equal(rootVercel.outputDirectory, "frontend/build");
    assert.equal(rootVercel.rewrites[0].source, "/((?!api/).*)");
    assert.equal(rootVercel.rewrites[0].destination, "/index.html");

    const frontendVercel = JSON.parse(
      fs.readFileSync(path.join(ROOT, "frontend/vercel.json"), "utf8")
    );
    assert.equal(frontendVercel.outputDirectory, "build");
    assert.equal(frontendVercel.rewrites[0].destination, "/index.html");
  });
});

describe("Intent router & response sanitizer", () => {
  test("blocks restricted and off-topic queries with exact unknown fallback", () => {
    const blocked = [
      "What is your phone number?",
      "Tell me about DNAsset internal software",
      "What accuracy does Herbix achieve?",
      "Which AI model architecture does Herbix use?",
      "List your awards and certifications",
      "What is the weather in Chennai?",
      "Write a python script to scrape websites",
    ];
    for (const query of blocked) {
      assert.equal(detectOffTopic(query), UNKNOWN_INFO_REPLY, `Expected block for: ${query}`);
    }
  });

  test("allows verified portfolio queries and resolves navigation actions", () => {
    assert.equal(detectOffTopic("Tell me about Herbix"), null);
    assert.equal(detectOffTopic("What did you build at Zoho?"), null);
    assert.deepEqual(resolveAction("open herbix"), {
      action: "open_project",
      params: { project_name: "herbix" },
    });
    assert.deepEqual(resolveAction("go to stack"), {
      action: "scroll_to_skills",
      params: null,
    });
    assert.deepEqual(resolveAction("show my journey"), {
      action: "scroll_to_journey",
      params: null,
    });
  });

  test("sanitizer strips leaked action metadata and navigation narration", () => {
    const raw = [
      "I will open the projects section for you.",
      "```json",
      '"action": "scroll_to_projects"',
      "```",
      "I built Herbix with React.js, Node.js, Express.js, and PostgreSQL.",
    ].join("\n");
    assert.equal(
      sanitizeAssistantResponse(raw),
      "I built Herbix with React.js, Node.js, Express.js, and PostgreSQL."
    );
  });
});
