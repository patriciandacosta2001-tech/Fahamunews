import { readdir, readFile, writeFile } from "node:fs/promises";
import yaml from "yaml";
const { parse } = yaml;
const dir = new URL("../content/articles/", import.meta.url);
const articles = {};
for (const file of await readdir(dir)) {
  if (!file.endsWith(".mdoc")) continue;
  const text = await readFile(new URL(file, dir), "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error("Invalid article: " + file);
  const fields = parse(match[1]);
  articles[file.slice(0, -5)] = { ...fields, date: fields.date ? String(fields.date) : null, body: match[2] };
}
await writeFile(new URL("../lib/published-articles.json", import.meta.url), JSON.stringify(articles));
