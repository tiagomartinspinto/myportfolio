// Publish guard. GitHub Pages serves every file committed to this public
// repository, so this script checks what is, or is about to be, published:
//
//   node tools/check-publish.mjs             the working copy: files in the Git
//                                            index plus untracked files that are
//                                            not ignored (what "git add" would add)
//   node tools/check-publish.mjs --staged    exactly the tree the next commit
//                                            would record (the Git index),
//                                            including partially staged files
//   node tools/check-publish.mjs --ref main  exactly the files of a commit,
//                                            branch, tag or tree, read from Git
//
// Checks:
//
//   - only expected kinds of file are tracked (an allowlist, not a blocklist);
//   - images and videos carry no EXIF, XMP, IPTC, comments, device or location
//     metadata;
//   - text files contain no credentials, private keys or local machine paths;
//   - the generated HTML, sitemap and robots.txt are up to date.
//
// It cannot judge content: consent, credits and private records must still be
// kept out of the repository by decision, not by tooling.
//
// No dependencies. The tracked hooks in .githooks/ run it before every commit
// (--staged) and every push (--ref for each commit the push introduces) once a
// clone has run
//   git config core.hooksPath .githooks
// Hooks can be skipped or missing, so run it by hand before publishing too.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 });
const refIndex = process.argv.indexOf("--ref");
const STAGED = process.argv.includes("--staged");
if ((refIndex > 0 && !process.argv[refIndex + 1]) || (refIndex > 0 && STAGED)) {
  console.error("Usage: node tools/check-publish.mjs [--staged | --ref <commit|branch|tag|tree>]");
  process.exit(2);
}
// --staged checks the tree "git commit" would record. write-tree fails (and so
// does this check) while the index has unresolved merge conflicts.
const REF = STAGED ? run("git", ["write-tree"]).trim() : refIndex > 0 ? process.argv[refIndex + 1] : null;
const LABEL = STAGED ? "the staged tree" : REF;

const files = REF
  ? run("git", ["ls-tree", "-r", "-z", "--name-only", REF]).split("\0").filter(Boolean)
  : [...new Set(run("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"]).split("\0"))]
      .filter(Boolean)
      .filter((file) => existsSync(ROOT + file));
const read = (file) =>
  REF
    ? execFileSync("git", ["show", `${REF}:${file}`], { cwd: ROOT, maxBuffer: 1 << 28 })
    : readFileSync(ROOT + file);
const problems = [];

// Everything the site is made of. Anything else must be added here on purpose.
const ALLOWED = [
  /^(index\.html|styles\.css|script\.js|background\.js|robots\.txt|sitemap\.xml|CNAME|\.nojekyll|\.gitignore)$/,
  /^(README|DESIGN|PROJECT_DIRECTION)\.md$/,
  /^data\/(site|projects)\.js$/,
  /^projects\/[a-z0-9-]+\/index\.html$/,
  /^privacy\/index\.html$/,
  /^tools\/(build-pages|generate-placeholders|check-publish)\.mjs$/,
  /^\.githooks\/(pre-commit|pre-push)$/,
  /^assets\/(favicon\.(svg|ico)|social\/[a-z0-9-]+\.jpg|fonts\/[A-Za-z0-9.-]+\.(woff2|txt))$/,
  /^assets\/placeholders\/[a-z0-9-]+\.svg$/,
  /^assets\/projects\/[a-z0-9-]+\/[A-Za-z0-9._-]+\.(jpe?g|png|mp4)$/i
];

for (const file of files) {
  if (!ALLOWED.some((pattern) => pattern.test(file))) {
    problems.push(`${file}: not an expected public file (see ALLOWED in tools/check-publish.mjs)`);
  }
}

// ------------------------------------------------------------- media metadata

const jpegMetadata = (data) => {
  const found = [];
  let i = 2;
  while (i + 4 <= data.length && data[i] === 0xff) {
    const marker = data[i + 1];
    if (marker === 0xda || marker === 0xd9) break;
    const length = data.readUInt16BE(i + 2);
    const body = data.subarray(i + 4, i + 2 + length);
    const isAllowedApp =
      (marker === 0xe0 && body.subarray(0, 4).toString("latin1") === "JFIF") ||
      (marker === 0xe2 && body.subarray(0, 11).toString("latin1") === "ICC_PROFILE") ||
      (marker === 0xee && body.subarray(0, 5).toString("latin1") === "Adobe");
    if ((marker >= 0xe0 && marker <= 0xef && !isAllowedApp) || marker === 0xfe) {
      found.push(marker === 0xfe ? "comment" : `APP${marker - 0xe0}`);
    }
    i += 2 + length;
  }
  return found;
};

const PNG_ALLOWED = new Set(["IHDR", "PLTE", "IDAT", "IEND", "tRNS", "iCCP", "sRGB", "gAMA", "cHRM", "pHYs", "sBIT"]);
const pngMetadata = (data) => {
  const found = [];
  let i = 8;
  while (i + 8 <= data.length) {
    const length = data.readUInt32BE(i);
    const type = data.subarray(i + 4, i + 8).toString("latin1");
    if (!PNG_ALLOWED.has(type)) found.push(type);
    i += 12 + length;
  }
  return found;
};

// QuickTime/MP4 user-data atoms for location, device, software and Apple
// metadata. Built from char codes so this file does not match itself.
const MP4_KEYS = ["xyz", "mak", "mod", "swr", "too", "day", "ART", "aut", "cmt"].map((key) =>
  Buffer.concat([Buffer.from([0xa9]), Buffer.from(key, "latin1")])
);
const mp4Metadata = (data) => {
  const found = MP4_KEYS.filter((key) => data.includes(key)).map((key) => key.subarray(1).toString("latin1"));
  if (data.includes(Buffer.from("com.apple.quicktime", "latin1"))) found.push("com.apple.quicktime");
  return found;
};

for (const file of files) {
  const lower = file.toLowerCase();
  let found = [];
  if (/\.jpe?g$/.test(lower)) found = jpegMetadata(read(file));
  else if (lower.endsWith(".png")) found = pngMetadata(read(file));
  else if (lower.endsWith(".mp4")) found = mp4Metadata(read(file));
  if (found.length) {
    problems.push(`${file}: embedded metadata (${[...new Set(found)].join(", ")}); strip it before publishing`);
  }
}

// --------------------------------------------------- secrets and local paths

const TEXT = /\.(html|css|js|mjs|md|txt|xml|svg)$|^(CNAME|\.gitignore|\.githooks\/.+)$/;
const SECRET_PATTERNS = [
  ["private key", new RegExp("-----BEGIN [A-Z ]*" + "PRIVATE KEY-----")],
  ["GitHub token", new RegExp("\\b(gh[pousr]_[A-Za-z0-9]{30,}|github_" + "pat_[A-Za-z0-9_]{20,})")],
  ["AWS key", new RegExp("\\bAKI" + "A[0-9A-Z]{16}\\b")],
  ["API key", new RegExp("\\bsk-[A-Za-z0-9_-]{20,}")],
  ["Slack token", new RegExp("\\bxox[abprs]-[A-Za-z0-9-]{10,}")],
  ["local path", new RegExp("(/" + "Users/|/" + "home/[a-z]|[A-Z]:\\\\" + "Users\\\\|Next" + "cloud|Google" + "Drive-|My " + "Drive/)")]
];

for (const file of files.filter((name) => TEXT.test(name))) {
  const text = read(file).toString("utf8");
  for (const [label, pattern] of SECRET_PATTERNS) {
    if (pattern.test(text)) problems.push(`${file}: looks like it contains a ${label}`);
  }
}

// ---------------------------------------------------------- generated files

// Generated pages must match the data. Checked in the working copy; for
// --staged and --ref the same check runs in a temporary export of that tree.
const buildCheck = (dir) => {
  try {
    execFileSync("node", ["tools/build-pages.mjs", "--check"], { cwd: dir, encoding: "utf8", stdio: "pipe" });
  } catch (error) {
    problems.push(`generated files are out of date: run node tools/build-pages.mjs\n${error.stderr || ""}`.trim());
  }
};

if (!REF) {
  buildCheck(ROOT);
} else if (!files.includes("tools/build-pages.mjs")) {
  console.warn(`Note: ${LABEL} has no tools/build-pages.mjs, so generated files were not checked.`);
} else {
  const temp = mkdtempSync(join(tmpdir(), "check-publish-"));
  try {
    const tar = join(temp, "tree.tar");
    const dir = join(temp, "tree");
    mkdirSync(dir);
    run("git", ["archive", "--format=tar", "-o", tar, REF]);
    execFileSync("tar", ["-xf", tar, "-C", dir]);
    buildCheck(dir);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

if (problems.length) {
  console.error(`Publish check failed${REF ? ` for ${LABEL}` : ""} (${problems.length}):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`Publish check passed: ${files.length} files${REF ? ` in ${LABEL}` : " in the working copy"}.`);
