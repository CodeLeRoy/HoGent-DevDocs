import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('Architectuurdocumenten en werkwijzers bestaan in docs/', () => {
  assert.equal(fs.existsSync('docs/use_cases_en_user_stories.md'), true);
  assert.equal(fs.existsSync('docs/c4_architectuur_en_datamodel.md'), true);
  assert.equal(fs.existsSync('docs/ui_ux_design_system.md'), true);
  assert.equal(fs.existsSync('docs/werkwijzers'), true);
});