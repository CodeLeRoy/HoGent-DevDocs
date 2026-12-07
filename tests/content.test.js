import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

test('Valideer frontmatter en vak-submappen voor alle begrippen en errors', () => {
  const contentRoot = path.resolve('src/content');
  const validSemesters = new Set(['SEM1', 'SEM2', 'SEM3']);
  const errors = [];
  let checkedFiles = 0;

  function walkMarkdownFiles(dir) {
    if (!fs.existsSync(dir)) return [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    let files = [];
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        files = files.concat(walkMarkdownFiles(fullPath));
      } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name.toLowerCase() !== 'index.md') {
        files.push(fullPath);
      }
    }
    return files;
  }

  function parseFrontmatter(content) {
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) return null;
    const data = {};
    for (const line of match[1].split(/\r?\n/)) {
      const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
      if (kv) {
        data[kv[1].trim()] = kv[2].trim().replace(/^["']|["']$/g, '');
      }
    }
    return data;
  }

  for (const category of ['begrippen', 'errors']) {
    const categoryDir = path.join(contentRoot, category);
    const files = walkMarkdownFiles(categoryDir);

    for (const file of files) {
      checkedFiles++;
      const relPath = path.relative(process.cwd(), file);
      const raw = fs.readFileSync(file, 'utf8');
      const fm = parseFrontmatter(raw);

      if (!fm) {
        errors.push(`${relPath}: Geen geldige YAML frontmatter gevonden.`);
        continue;
      }

      const expectedType = category === 'begrippen' ? 'begrip' : 'error';
      if (fm.type !== expectedType) {
        errors.push(`${relPath}: Verwacht type="${expectedType}", kreeg "${fm.type || 'ontbreekt'}".`);
      }

      if (!fm.slug || !fm.titel || !fm.vak || !fm.semester) {
        errors.push(`${relPath}: Verplichte velden ontbreken (slug, titel, vak of semester).`);
      }

      if (fm.semester && !validSemesters.has(fm.semester)) {
        errors.push(`${relPath}: Ongeldig semester "${fm.semester}" (moet SEM1, SEM2 of SEM3 zijn).`);
      }

      const parentFolder = path.basename(path.dirname(file)).toLowerCase();
      if (fm.vak && parentFolder !== category && parentFolder !== fm.vak.toLowerCase()) {
        errors.push(`${relPath}: Submap "${parentFolder}" komt niet overeen met vak "${fm.vak}".`);
      }
    }
  }

  assert.ok(checkedFiles > 0, 'Geen Markdown-bestanden gevonden in src/content/begrippen of src/content/errors.');
  assert.equal(errors.length, 0, `Validatiefouten gevonden:\n${errors.map(e => ` - ${e}`).join('\n')}`);
});