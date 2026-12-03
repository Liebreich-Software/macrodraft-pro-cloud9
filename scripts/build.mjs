import { mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { SAMPLE_GRID_CORPUS } from '../src/data/sampleGridCorpus.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const distDir = resolve(root, 'dist');
const samplesDir = resolve(root, 'samples');

mkdirSync(distDir, { recursive: true });
mkdirSync(samplesDir, { recursive: true });

await esbuild.build({
  entryPoints: [resolve(root, 'src/web/app.ts')],
  bundle: true,
  format: 'esm',
  target: ['es2022'],
  outfile: resolve(distDir, 'app.js'),
  minify: false,
  sourcemap: true,
});

copyFileSync(resolve(root, 'src/web/index.html'), resolve(distDir, 'index.html'));
copyFileSync(resolve(root, 'src/web/styles.css'), resolve(distDir, 'styles.css'));

// Write standalone GraphQL-wrapped GRID sample JSON for drag-and-drop & Companion CLI verification
const samplePayload = {
  data: {
    seriesState: SAMPLE_GRID_CORPUS[0],
  },
};
writeFileSync(
  resolve(samplesDir, 'sample_grid_series_state.json'),
  JSON.stringify(samplePayload, null, 2) + '\n',
  'utf8'
);

console.log('Build complete: dist/index.html, dist/styles.css, dist/app.js, samples/sample_grid_series_state.json');
