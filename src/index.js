'use strict';
const fs = require('fs');
const { checkUrl } = require('./check');

function input(name) {
  // GitHub preserves hyphens in INPUT_* env names (e.g. INPUT_FAIL-ON-ERROR),
  // while some runners use underscores, so check both forms.
  const hyphenKey = 'INPUT_' + name.toUpperCase();
  const underscoreKey = 'INPUT_' + name.replace(/-/g, '_').toUpperCase();
  return (process.env[hyphenKey] || process.env[underscoreKey] || '').trim();
}

function setOutput(name, value) {
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `${name}<<EOF\n${value}\nEOF\n`);
  }
}

(async () => {
  const urls = input('urls').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
  const fail = input('fail-on-error').toLowerCase() !== 'false';
  const timeout = parseInt(input('timeout-ms') || '15000', 10);
  if (!urls.length) {
    console.error('::error::No URLs provided');
    process.exit(1);
  }
  const results = [];
  for (const u of urls) {
    const r = await checkUrl(u, timeout);
    results.push(r);
    console.log(`\n${r.ok ? 'PASS' : 'FAIL'} ${u} (HTTP ${r.status})`);
    r.errors.forEach((e) => console.log(`  ERROR: ${e}`));
    r.warnings.forEach((w) => console.log(`  WARN:  ${w}`));
    if (r.info.title) console.log(`  Title: ${r.info.title}`);
    console.log(`  Schema: ${r.info.schemaTypes.join(', ') || 'none'} | FAQ questions: ${r.info.faqQuestions || 0} | offers: ${r.info.hasOffers ? 'yes' : 'no'}`);
  }
  const errors = results.reduce((a, r) => a + r.errors.length, 0);
  setOutput('report', JSON.stringify(results, null, 2));
  setOutput('errors', String(errors));
  if (process.env.GITHUB_STEP_SUMMARY) {
    let md = '## SEO & Schema Checker by ToolJet Hub\n\n| URL | Status | Errors | Warnings |\n|---|---|---|---|\n';
    for (const r of results) {
      md += `| ${r.url} | ${r.status} | ${r.errors.length} | ${r.warnings.length} |\n`;
    }
    md += '\nFree calculators & generators: https://tooljethub.com\n';
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  }
  if (errors && fail) {
    console.error(`::error::${errors} SEO/schema error(s) found`);
    process.exit(1);
  }
})();
