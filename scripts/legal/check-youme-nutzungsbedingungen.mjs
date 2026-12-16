import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { youmeDatenschutzBlocks } from "../../lib/legal/youmeDatenschutzBlocks.mjs";

const root = new URL("../../", import.meta.url);
const markdown = readFileSync(new URL("content/legal/youme-nutzungsbedingungen.de.md", root), "utf8");
const bundled = readFileSync(new URL("content/legal/youmeNutzungsbedingungenSource.ts", root), "utf8");
const prefix = "export const youmeNutzungsbedingungenSource = ";
const start = bundled.indexOf(prefix);
assert.ok(start >= 0);
assert.equal(JSON.parse(bundled.slice(start + prefix.length).replace(/;\s*$/, "")), markdown);

const blocks = youmeDatenschutzBlocks(markdown);
assert.deepEqual(
  blocks.filter((block) => block.type === "h2").map((block) => block.text),
  [
    "§ 1 Anbieter und Geltungsbereich",
    "§ 2 Leistung",
    "§ 3 Unzulässige Inhalte und Missbrauch",
    "§ 4 Prüfung von Veröffentlichungen",
    "§ 5 Nachrichten und Zugriff der Moderation",
    "§ 6 Melden und Blockieren",
    "§ 7 Zahlungen und Erstattungen",
    "§ 8 Sicherheit bei Treffen",
    "§ 9 Änderungen",
    "§ 10 Kontakt",
  ]
);
assert.match(markdown, /Fassung: 1\.0 · Stand: 10\. Dezember 2026/);
assert.doesNotMatch(markdown, /\{[^}]*\}/);
assert.doesNotMatch(markdown, /YouMe/i);
assert.match(markdown, /Die Freuly App ist kein Notrufdienst\./);
assert.match(markdown, /Gewerbe Sheshenia-Freuly/);
console.log("youme nutzungsbedingungen text check ok");
