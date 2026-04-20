#!/usr/bin/env node
const { readStdin } = require('./adapter');
readStdin().then(raw => {
  try {
    const input   = JSON.parse(raw);
    const prompt  = input.prompt || input.content || input.message || '';
    const patterns = [
      /sk-[a-zA-Z0-9]{20,}/,
      /ghp_[a-zA-Z0-9]{36,}/,
      /AKIA[A-Z0-9]{16}/,
      /xox[bpsa]-[a-zA-Z0-9-]+/,
      /-----BEGIN (RSA |EC )?PRIVATE KEY-----/,
    ];
    for (const pat of patterns) {
      if (pat.test(prompt)) {
        console.error('[dan] WARNING: Potential secret detected in prompt!');
        console.error('[dan] Remove secrets before submitting. Use environment variables.');
        break;
      }
    }
  } catch {}
  process.stdout.write(raw);
}).catch(() => process.exit(0));
