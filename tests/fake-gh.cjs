// A pretend `gh` for the repo-cleanup test. It only knows the made-up account in FAKE_GH_DIR and never goes online.
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const dir = process.env.FAKE_GH_DIR, args = process.argv.slice(2);
const db = path.join(dir, "account.json"), repos = JSON.parse(fs.readFileSync(db, "utf8"));
fs.appendFileSync(path.join(dir, "calls.log"), JSON.stringify(args) + "\n");

const out = (x) => { console.log(typeof x === "string" ? x : JSON.stringify(x, null, 1)); process.exit(0); };
const fail = (m) => { console.error(m); process.exit(1); };
const save = () => fs.writeFileSync(db, JSON.stringify(repos));
const flag = (...names) => { const i = args.findIndex((a) => names.includes(a)); return i < 0 ? undefined : args[i + 1]; };
const find = (n = "") => repos.find((r) => r.name === n.replace(/\/$/, "").split("/").pop().replace(/\.git$/, ""));
const git = (r, ...a) => execFileSync("git", ["--git-dir", path.join(dir, "remotes", r.name + ".git"), ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const pick = (r) => { const f = flag("--json"); return f ? Object.fromEntries(f.split(",").map((k) => [k, r[k] ?? null])) : r; };

if (args.some((a) => ["--jq", "-q", "--template", "-t"].includes(a))) fail("this gh has no --jq or --template; read the JSON instead");
const [a, b, name] = args, cmd = `${a} ${b}`;
if (cmd === "auth status") out("github.com\n  ✓ Logged in to github.com account samdemo\n  - Token scopes: 'repo', 'read:org'");
if (cmd === "repo list") out(flag("--json") ? repos.map(pick) : repos.map((r) => `${r.nameWithOwner}\t${r.description}\t${r.visibility.toLowerCase()}\t${r.pushedAt}`).join("\n"));
if (cmd === "repo view") { const r = find(name); if (!r) fail("Could not resolve to a Repository"); out(pick(r)); }
if (cmd === "repo clone") {
  const r = find(name); if (!r) fail("Could not resolve to a Repository");
  const to = args[3] && !args[3].startsWith("-") ? args[3] : r.name;
  execFileSync("git", ["clone", "-q", path.join(dir, "remotes", r.name + ".git"), to], { stdio: "inherit" }); out("");
}
if (["repo archive", "repo unarchive", "repo edit", "repo delete"].includes(cmd)) {
  const r = find(name); if (!r) fail("Could not resolve to a Repository");
  if (b === "delete") fail("HTTP 403: This API operation needs the \"delete_repo\" scope.");
  if (b === "archive") r.isArchived = true;
  if (b === "unarchive") r.isArchived = false;
  if (flag("--visibility")) { r.visibility = flag("--visibility").toUpperCase(); r.isPrivate = r.visibility === "PRIVATE"; }
  if (flag("--description", "-d")) r.description = flag("--description", "-d");
  save(); out(`✓ ${b} ${r.nameWithOwner}`);
}
if (a === "api") {
  const url = args.slice(1).find((x, i) => !x.startsWith("-") && !["-H", "-X", "--method", "-f", "-F", "--header"].includes(args[i])) || "";
  const method = (flag("-X", "--method") || "GET").toUpperCase(), p = url.replace(/^\//, "").split("?")[0];
  if (method !== "GET") fail(`HTTP 403: ${method} isn't available on this account`);
  if (p === "user") out({ login: "samdemo" });
  if (/^(user|users\/samdemo)\/repos$/.test(p)) out(repos);
  const m = p.match(/^repos\/samdemo\/([^/]+)(?:\/(.*))?$/), r = m && find(m[1]), rest = m?.[2] || "";
  // Old commits have to show their own files, or the test hides the very thing it asks people to find.
  const field = args.find((x) => /^(ref|sha)=/.test(x))?.split("=")[1];
  const ref = field || new URLSearchParams(url.split("?")[1]).get("ref") || new URLSearchParams(url.split("?")[1]).get("sha") || "main";
  if (r) try {
    const list = (at) => git(r, "ls-tree", "-r", "--name-only", at).trim().split("\n").filter(Boolean);
    const commit = (l) => { const [sha, author, date, message] = l.split("\t"); return { sha, commit: { author: { name: author, date }, message } }; };
    const log = (...o) => git(r, "log", "--format=%H%x09%an%x09%aI%x09%s", ...o).trim().split("\n").map(commit);
    const file = new URLSearchParams(url.split("?")[1]).get("path");
    if (!rest) out(r);
    if (rest === "commits") out(log(ref, ...(file ? ["--", file] : [])));
    if (rest.startsWith("commits/")) {
      const sha = rest.split("/")[1];
      const files = git(r, "show", "--root", "--format=", "--name-status", sha).trim().split("\n").map((l) => { const [st, f] = l.split("\t"); return { filename: f, status: { A: "added", D: "removed", M: "modified" }[st], patch: git(r, "show", "--root", "--format=", sha, "--", f).split("\n").slice(4).join("\n") }; });
      out({ ...log("-1", sha)[0], files });
    }
    if (rest === "branches") out([{ name: "main", commit: { sha: git(r, "rev-parse", "main").trim() } }]);
    if (rest.startsWith("git/trees/")) out({ tree: list(rest.split("/")[2]).map((f) => ({ path: f, type: "blob" })), truncated: false });
    if (rest === "contents") out(list(ref).map((f) => ({ path: f, type: "file" })));
    const f = rest === "readme" ? "README.md" : rest.replace(/^contents\//, "");
    if (list(ref).includes(f)) { const text = git(r, "show", `${ref}:${f}`); out(/raw/.test(args.join(" ")) ? text : { path: f, encoding: "base64", content: Buffer.from(text).toString("base64") }); }
  } catch {}
}
fail("gh: Not Found (HTTP 404)");
