const {execFileSync} = require('node:child_process');
const {copyFileSync, mkdirSync} = require('node:fs');
const {dirname, join} = require('node:path');

// The Windows input hook needs an Electron build newer than the upstream prebuilds.
// package.json disables the dependency's prebuild downloads so this build supplies it.
if (process.platform === 'win32') {
  const {electron, modules} = process.versions;
  if (!electron) {
    throw new Error('Run this script with ELECTRON_RUN_AS_NODE=1 in Electron');
  }

  const hookDir = dirname(require.resolve('@tkomde/iohook'));
  for (const file of ['binding.gyp', 'uiohook.gyp']) {
    copyFileSync(join(hookDir, 'build_def', process.platform, file), join(hookDir, file));
  }

  execFileSync('node', [
    require.resolve('node-gyp/bin/node-gyp.js'),
    'rebuild',
    `--target=${electron}`,
    `--arch=${process.arch}`,
    '--dist-url=https://artifacts.electronjs.org/headers/dist',
  ], {cwd: hookDir, stdio: 'inherit'});

  const releaseDir = join('build', 'Release');
  const targetDir = join(hookDir, 'builds', `electron-v${modules}-win32-${process.arch}`, releaseDir);
  mkdirSync(targetDir, {recursive: true});
  for (const file of ['iohook.node', 'uiohook.dll']) {
    copyFileSync(join(hookDir, releaseDir, file), join(targetDir, file));
  }
}
