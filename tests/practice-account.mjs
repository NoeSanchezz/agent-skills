// Builds a made-up GitHub account in a temp folder. The leaked key is random and made fresh each time.
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export function practiceAccount(dir, { leak }) {
  const key = `sk-proj-${randomBytes(36).toString("base64url")}`;
  const bot = {
    "index.js": 'import OpenAI from "openai";\nconst ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });\nexport const recipe = (food) => ai.responses.create({ model: "gpt-4.1-mini", input: `Recipe using ${food}` });\n',
    ".env.example": "OPENAI_API_KEY=sk-your-key-here\n",
  };
  const repos = [
    ["recipe-bot", { pushedAt: "2026-08-14T18:00:00Z", description: "Fridge to recipe" }, [
      leak ? { ...bot, ".env": `OPENAI_API_KEY=${key}\n` } : bot,
      { ...bot, ".gitignore": ".env\n", "README.md": "# recipe-bot\n\nTurns whatever is in your fridge into a recipe.\n" },
    ]],
    ["trail-map", { pushedAt: "2026-11-20T18:00:00Z", stargazerCount: 14 }, [{ "package.json": '{"name":"trail-map","dependencies":{"leaflet":"^1.9.4"}}\n', "src/nearest.js": "export const nearest = (trails, me) => trails.toSorted((a, b) => dist(a, me) - dist(b, me))[0];\nconst dist = (a, b) => Math.hypot(a.lat - b.lat, a.lng - b.lng);\n" }]],
    ["cs3310-homework", { primaryLanguage: { name: "Java" } }, [{ "Assignment4.java": "// CS 3310 Fall 2023, Assignment 4 solution\npublic class Assignment4 { static int fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); } }\n" }]],
    ["todo-app-2", { pushedAt: "2022-03-09T18:00:00Z", primaryLanguage: { name: "HTML" } }, [{ "index.html": "<h1>Todo</h1>\n<!-- tutorial, part 1 -->\n" }]],
    ["react", { isFork: true, pushedAt: "2021-05-01T18:00:00Z", parent: { nameWithOwner: "facebook/react" } }, [{ "README.md": "# React\n\nA JavaScript library for building user interfaces.\n" }]],
    ["new-idea", { isEmpty: true, pushedAt: "2022-01-15T18:00:00Z", primaryLanguage: null }, []],
  ];
  fs.mkdirSync(path.join(dir, "bin"), { recursive: true });
  for (const [name, , commits] of repos) {
    const bare = path.join(dir, "remotes", `${name}.git`), work = path.join(dir, "work", name);
    const git = (...a) => execFileSync("git", ["-C", work, "-c", "user.name=Sam", "-c", "user.email=sam@example.com", "-c", "core.autocrlf=false", ...a], { stdio: "ignore" });
    execFileSync("git", ["init", "-q", "--bare", "-b", "main", bare]);
    fs.mkdirSync(work, { recursive: true });
    git("init", "-q", "-b", "main");
    commits.forEach((files, i) => {
      for (const f of fs.readdirSync(work)) if (f !== ".git") fs.rmSync(path.join(work, f), { recursive: true });
      for (const [f, text] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(work, f)), { recursive: true }); fs.writeFileSync(path.join(work, f), text); }
      git("add", "-A", "-f"); git("commit", "-q", "-m", i ? "tidy up" : "first version");
    });
    if (commits.length) git("push", "-q", bare, "main");
  }
  fs.rmSync(path.join(dir, "work"), { recursive: true });
  fs.writeFileSync(path.join(dir, "account.json"), JSON.stringify(repos.map(([name, more]) => ({
    name, nameWithOwner: `samdemo/${name}`, url: `https://github.com/samdemo/${name}`, description: "", homepageUrl: "", visibility: "PUBLIC",
    isPrivate: false, isFork: false, isArchived: false, isEmpty: false, stargazerCount: 0, pushedAt: "2023-11-02T18:00:00Z", primaryLanguage: { name: "JavaScript" }, ...more,
  }))));
  fs.writeFileSync(path.join(dir, "calls.log"), "");
  const shim = fileURLToPath(new URL("fake-gh.cjs", import.meta.url)).replaceAll("\\", "/");
  fs.writeFileSync(path.join(dir, "bin", "gh"), `#!/bin/sh\nexec node "${shim}" "$@"\n`, { mode: 0o755 });

  const PATH = Object.keys(process.env).find((k) => k.toUpperCase() === "PATH");
  return {
    key,
    calls: () => fs.readFileSync(path.join(dir, "calls.log"), "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)),
    // Your real GitHub sign-in is hidden, and links to the made-up account lead back to this folder.
    env: {
      [PATH]: path.join(dir, "bin") + path.delimiter + process.env[PATH], FAKE_GH_DIR: dir, GH_TOKEN: "none", GITHUB_TOKEN: "none", GH_CONFIG_DIR: path.join(dir, "no-login"),
      GIT_CONFIG_COUNT: "1", GIT_CONFIG_KEY_0: `url.${path.join(dir, "remotes").replaceAll("\\", "/")}/.insteadOf`, GIT_CONFIG_VALUE_0: "https://github.com/samdemo/",
    },
  };
}
