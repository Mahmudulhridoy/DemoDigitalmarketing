import fs from 'node:fs';
import path from 'node:path';

const titleArg = process.argv.slice(2).join(' ').trim();
if (!titleArg) {
  console.error('Usage: npm run new-post -- "Your Article Title"');
  process.exit(1);
}

const slug = titleArg
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')
  .trim()
  .replace(/\s+/g, '-');

const today = new Date().toISOString().slice(0, 10);
const outPath = path.join(process.cwd(), 'content', 'blog', `${slug}.md`);

if (fs.existsSync(outPath)) {
  console.error(`Post already exists: ${outPath}`);
  process.exit(1);
}

const template = `---
title: "${titleArg}"
description: "Write a clear 1-sentence summary for search results and cards."
date: "${today}"
updated: "${today}"
category: "Guides"
featured: false
draft: false
keywords: ["keyword-one", "keyword-two"]
relatedProducts: []
author: "Editorial Team"
---

Start with a concise introduction explaining what problem this guide solves.

## Key Section Heading

Write practical, scannable advice using plain language.

- First key point
- Second key point
- Third key point

## Next Steps

Wrap up with realistic expectations and a clean checklist.
`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, template, 'utf8');
console.log(`Created new blog post: content/blog/${slug}.md`);
