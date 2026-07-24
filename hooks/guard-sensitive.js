#!/usr/bin/env node
/**
 * PreToolUse hook — blocks writes to sensitive files.
 * Claude Code passes event context as JSON on stdin.
 * Exit 0 = allow. Exit 2 = block with error message.
 */
const fs = require('fs');

let input = '';
process.stdin.on('data', chunk => { input += chunk; });
process.stdin.on('end', () => {
  try {
    const event = JSON.parse(input);
    const filePath = (event.tool_input?.file_path || '').toLowerCase();

    const sensitivePatterns = [
      /\.env$/,
      /\.env\./,
      /private[-_]key/,
      /id_rsa/,
      /\.pem$/,
      /secrets\.json/,
      /credentials\.json/
    ];

    const isSensitive = sensitivePatterns.some(pattern => pattern.test(filePath));

    if (isSensitive) {
      console.error(
        `[dev-workflow-agent] BLOCKED: Write to sensitive file denied: ${filePath}\n` +
        `If this is intentional, edit the file manually.`
      );
      process.exit(2); // Exit code 2 = block the tool call
    }

    process.exit(0); // Allow
  } catch {
    process.exit(0); // On parse error, allow and don't block
  }
});