#!/usr/bin/env node
/**
 * Cursor Hook Adapter for dan-next-UI
 * Transforms Cursor stdin JSON into a normalized format,
 * then delegates to the appropriate hook script.
 */

const { execFileSync } = require('child_process');
const path = require('path');

const MAX_STDIN = 1024 * 1024;

function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => {
      if (data.length < MAX_STDIN) data += chunk.substring(0, MAX_STDIN - data.length);
    });
    process.stdin.on('end', () => resolve(data));
  });
}

function normalize(input, overrides = {}) {
  return {
    tool_input: {
      command:   input.command   || input.args?.command   || '',
      file_path: input.path      || input.file            || input.args?.filePath || '',
      ...overrides.tool_input,
    },
    tool_output: {
      output: input.output || input.result || '',
      ...overrides.tool_output,
    },
    _cursor: {
      conversation_id:  input.conversation_id,
      hook_event_name:  input.hook_event_name,
      workspace_roots:  input.workspace_roots,
      model:            input.model,
    },
  };
}

function hookEnabled(hookId, allowedProfiles = ['standard', 'strict']) {
  const rawProfile = String(process.env.DAN_HOOK_PROFILE || 'standard').toLowerCase();
  const profile = ['minimal', 'standard', 'strict'].includes(rawProfile) ? rawProfile : 'standard';

  const disabled = new Set(
    String(process.env.DAN_DISABLED_HOOKS || '')
      .split(',')
      .map(v => v.trim().toLowerCase())
      .filter(Boolean)
  );

  if (disabled.has(String(hookId || '').toLowerCase())) return false;
  return allowedProfiles.includes(profile);
}

module.exports = { readStdin, normalize, hookEnabled };
