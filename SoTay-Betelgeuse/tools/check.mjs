#!/usr/bin/env node
// Kiểm workspace Betelgeuse trước khi giao.
//
//   node tools/check.mjs
//
// Kiểm: cây trang, tiêu đề trùng, wikilink, database block, tên file.
// Không đụng vào ứng dụng Betelgeuse và không gọi mạng.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const notes = [];
const SKIP = new Set([".git", ".trash", ".betelgeuse", ".assets", "node_modules", "tools"]);

function walk(dir, base = "") {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name.startsWith(".")) continue;
    if (SKIP.has(entry.name)) continue;
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...walk(path.join(dir, entry.name), rel));
    else if (entry.name.endsWith(".md")) files.push(rel);
  }
  return files;
}

const files = walk(ROOT);
const pages = new Map();

function frontMatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n?/);
  const data = {};
  if (!match) return { data, body: text };
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([^:#]+):\s*(.*)$/);
    if (!pair) continue;
    data[pair[1].trim()] = pair[2].trim().replace(/^"|"$/g, "");
  }
  return { data, body: text.slice(match[0].length) };
}

for (const rel of files) {
  const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const { data, body } = frontMatter(text);
  const base = path.basename(rel, ".md");
  const title = base;
  if (pages.has(title)) errors.push(`Tiêu đề trùng: "${title}" ở ${rel} và ${pages.get(title).rel}`);
  const forbidden = /[\\/:*?"<>|#^[\]]/;
  if (forbidden.test(base)) errors.push(`${rel}: tên file có ký tự Betelgeuse không nhận`);
  pages.set(title, { rel, body, data });
}

// Mỗi folder có trang phải có trang cha cùng tên ở cấp trên.
const dirs = new Set();
for (const rel of files) {
  const dir = path.posix.dirname(rel);
  if (dir !== ".") dirs.add(dir);
}
for (const dir of dirs) {
  if (SKIP.has(path.posix.basename(dir))) continue;
  if (!fs.existsSync(path.join(ROOT, `${dir}.md`))) errors.push(`Thiếu trang cha: ${dir}.md`);
}

// Mọi wikilink phải trỏ tới một tiêu đề có thật.
let links = 0;
for (const [title, page] of pages) {
  const prose = page.body.replace(/```[\s\S]*?```/g, " ").replace(/`[^`\n]*`/g, " ");
  const matches = prose.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g);
  for (const match of matches) {
    links += 1;
    const target = match[1].trim();
    if (!pages.has(target)) errors.push(`${page.rel}: wikilink hỏng [[${target}]]`);
  }
}

// Database block phải là JSON đọc được và view phải dùng đúng tên cột.
for (const [title, page] of pages) {
  if (page.data.type !== "database") continue;
  const match = page.body.match(/```database\n([\s\S]*?)\n```/);
  if (!match) {
    errors.push(`${page.rel}: thiếu khối \`\`\`database`);
    continue;
  }
  let schema;
  try {
    schema = JSON.parse(match[1]);
  } catch (error) {
    errors.push(`${page.rel}: JSON database lỗi, ${error.message}`);
    continue;
  }
  const names = new Set((schema.properties || []).map((property) => property.name));
  for (const view of schema.views || []) {
    if (view.groupBy && !names.has(view.groupBy)) errors.push(`${page.rel}: view ${view.id} groupBy lạ`);
    if (view.dateProperty && !names.has(view.dateProperty)) errors.push(`${page.rel}: view ${view.id} dateProperty lạ`);
  }
  const rowsDir = page.rel.replace(/\.md$/, "");
  if (!fs.existsSync(path.join(ROOT, rowsDir))) notes.push(`${page.rel}: chưa có folder dòng`);
}

// Đếm nhanh để so với AFFiNE.
const sections = files.filter((rel) => !rel.includes("/"));
notes.push(`${pages.size} trang, ${sections.length} trang ở gốc, ${links} wikilink.`);

if (errors.length) {
  for (const error of errors) console.error(`LỖI: ${error}`);
  console.error(`\n${errors.length} lỗi.`);
  process.exit(1);
}
for (const note of notes) console.log(note);
console.log("OK: workspace Betelgeuse đọc được.");
