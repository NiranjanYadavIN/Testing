import { spawn } from 'child_process';

const args = process.argv.slice(2);
const filteredArgs = [];

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--host') {
    filteredArgs.push('-H');
    if (i + 1 < args.length) {
      filteredArgs.push(args[i + 1]);
      i++;
    }
  } else if (arg.startsWith('--host=')) {
    const host = arg.split('=')[1];
    filteredArgs.push('-H', host);
  } else if (arg === '--port') {
    filteredArgs.push('-p');
    if (i + 1 < args.length) {
      filteredArgs.push(args[i + 1]);
      i++;
    }
  } else if (arg.startsWith('--port=')) {
    const port = arg.split('=')[1];
    filteredArgs.push('-p', port);
  } else {
    filteredArgs.push(arg);
  }
}

// Ensure -p 3000 and -H 0.0.0.0 are set if not provided
if (!filteredArgs.includes('-p')) {
  filteredArgs.push('-p', '3000');
}
if (!filteredArgs.includes('-H')) {
  filteredArgs.push('-H', '0.0.0.0');
}
if (!filteredArgs.includes('--turbo') && !filteredArgs.includes('--turbopack')) {
  filteredArgs.push('--turbo');
}

console.log('Running next dev with args:', filteredArgs);

import fs from 'fs';
const logStream = fs.createWriteStream('/tmp/next-dev.log', { flags: 'a' });

const nextBin = './node_modules/.bin/next';
const child = spawn(nextBin, ['dev', ...filteredArgs], {
  shell: true
});

if (child.stdout) {
  child.stdout.pipe(process.stdout);
  child.stdout.pipe(logStream);
}
if (child.stderr) {
  child.stderr.pipe(process.stderr);
  child.stderr.pipe(logStream);
}

child.on('close', (code) => {
  process.exit(code);
});
