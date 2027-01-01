// Run with node --test scripts/cleanup.test.js. Cleanup only touches temporary copies.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const postcss = require('postcss');
const tailwind = require('@tailwindcss/postcss');

const root = path.resolve(__dirname, '..');
const themes = fs.readdirSync(path.join(root, 'src/styles/themes')).filter((f) => f.endsWith('.css'));

function fixture(t, files) {
  // Stay under the project so CSS imports resolve through its node_modules.
  const cwd = fs.mkdtempSync(path.join(__dirname, '.cleanup-test-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  for (const entry of ['package.json', ...files]) {
    fs.cpSync(path.join(root, entry), path.join(cwd, entry), { recursive: true });
  }

  return {
    cwd,
    read: (name) => fs.readFileSync(path.join(cwd, name), 'utf8'),
    cleanup: (feature, input) =>
      execFileSync(process.execPath, [path.join(__dirname, 'cleanup.js'), feature, '--force'], {
        cwd,
        input
      })
  };
}

for (const [index, file] of themes.entries()) {
  const theme = path.basename(file, '.css');
  test(`cleanup keeps ${theme} usable on its own`, async (t) => {
    const { cwd, read, cleanup } = fixture(t, [
      'src/styles',
      'src/components/themes',
      'src/components/layout/header.tsx'
    ]);
    fs.appendFileSync(path.join(cwd, 'src/styles/theme.css'), '\n:root { --custom: 1; }\n');
    cleanup('themes', `${index + 1}\n`);

    assert.deepEqual(fs.readdirSync(path.join(cwd, 'src/styles/themes')), [file]);
    assert.ok(read('src/components/themes/theme.config.ts').includes(`DEFAULT_THEME = '${theme}'`));
    assert.doesNotMatch(read('src/components/layout/header.tsx'), /ThemeSelector/);
    assert.match(read('src/components/layout/header.tsx'), /ThemeModeToggle/);
    const fonts = read('src/components/themes/font.config.ts');
    for (const [, variable] of read(`src/styles/themes/${file}`).matchAll(/var\((--font-[\w-]+)\)/g)) {
      assert.ok(fonts.includes(`variable: '${variable}'`), `Missing loader for ${variable}`);
    }

    const from = path.join(cwd, 'src/styles/globals.css');
    const { css } = await postcss([tailwind({ base: cwd, optimize: false })]).process(
      read('src/styles/globals.css'),
      { from }
    );
    assert.ok(css.includes(`[data-theme='${theme}'] {`));
    assert.ok(css.includes(`[data-theme='${theme}'].dark {`));
    assert.match(css, /border-color: var\(--border\)/);
    assert.match(css, /--custom: 1;/);
  });
}

test('removing Clerk after notifications keeps removed links out of the sidebar', (t) => {
  const { read, cleanup } = fixture(t, ['src/components/layout', 'src/config/nav-config.ts']);
  cleanup('notifications');
  cleanup('clerk');
  assert.doesNotMatch(read('src/components/layout/app-sidebar.tsx'), /\/dashboard\/notifications/);
  assert.doesNotMatch(read('src/config/nav-config.ts'), /title: 'Login'/);
  assert.match(read('src/components/layout/app-sidebar.tsx'), /\/dashboard\/settings/);
});
