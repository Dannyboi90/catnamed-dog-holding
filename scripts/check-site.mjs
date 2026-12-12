#!/usr/bin/env node

import { spawnSync } from 'node:child_process';

const result = spawnSync(process.execPath, ['--test'], {
  cwd: new URL('..', import.meta.url),
  stdio: 'inherit'
});

process.exit(result.status ?? 1);
