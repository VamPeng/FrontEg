/**
 * 根据 scripts/data 元数据生成 examples 目录
 * 每节多个 .js 文件，每个文件只包含一个示例
 * 运行: npm run generate
 */
import { mkdir, writeFile, rm, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters as ch01to14 } from './data/ch01-ch14.mjs';
import { chapters as ch15to28 } from './data/ch15-ch28.mjs';
import { splitSectionCode } from './split-code.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const EXAMPLES = join(ROOT, 'examples');

const allChapters = [...ch01to14, ...ch15to28];

async function ensureDir(path) {
  await mkdir(path, { recursive: true });
}

async function writeFileSafe(path, content) {
  await ensureDir(dirname(path));
  await writeFile(path, content, 'utf8');
}

function buildFileHeader(chapter, section, filename) {
  return `/**
 * ${chapter.title} — ${section.name}
 * 示例: ${filename}
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node ${filename}
 */

`;
}

function buildExampleHtml(title, scriptFile) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body>
  <p>请打开开发者工具查看控制台输出。</p>
  <script type="module" src="./${scriptFile}"></script>
</body>
</html>
`;
}

let sectionCount = 0;
let fileCount = 0;

for (const chapter of allChapters) {
  const chapterDir = join(EXAMPLES, chapter.dir);
  await ensureDir(chapterDir);

  const chapterSections = [];

  for (const section of chapter.sections) {
    const sectionDir = join(chapterDir, section.dir);
    await ensureDir(sectionDir);
    sectionCount++;

    // 清理旧示例文件，避免残留 demo.js / 分段-2.js 等
    try {
      const existing = await readdir(sectionDir);
      for (const f of existing) {
        if (f.endsWith('.js') || f.endsWith('.html')) {
          await rm(join(sectionDir, f));
        }
      }
    } catch {
      /* ignore */
    }

    const examples = [];

    // 显式多文件（如 ES6 模块小节）— 不再合并 section.code
    if (section.moduleFiles) {
      for (const [name, content] of Object.entries(section.moduleFiles)) {
        if (name.endsWith('.js')) {
          examples.push({ filename: name, code: content.trim() });
        }
      }
    } else if (section.files?.length) {
      examples.push(...section.files);
    } else if (section.code) {
      const split = splitSectionCode(section.code);
      if (split.length === 0) {
        examples.push({ filename: '01-main.js', code: section.code.trim() });
      } else {
        examples.push(...split);
      }
    }

    const exampleLinks = [];

    for (const ex of examples) {
      const filePath = join(sectionDir, ex.filename);
      await writeFileSafe(
        filePath,
        buildFileHeader(chapter, section, ex.filename) + ex.code.trim() + '\n'
      );
      fileCount++;
      exampleLinks.push(`- [\`${ex.filename}\`](./${ex.filename})`);

      if (section.browser) {
        const htmlName = ex.filename.replace(/\.js$/, '.html');
        await writeFileSafe(
          join(sectionDir, htmlName),
          buildExampleHtml(`${section.name} — ${ex.filename}`, ex.filename)
        );
        fileCount++;
        exampleLinks[exampleLinks.length - 1] += ` · [浏览器](./${htmlName})`;
      }
    }

    chapterSections.push(`### ${section.name}\n\n${exampleLinks.join('\n')}`);

    const runHints = section.browser
      ? '用浏览器打开各示例对应的 `.html`，或 Live Server 打开本目录。'
      : examples
          .map((ex) => `\`node ${ex.filename}\``)
          .join('\n');

    await writeFileSafe(
      join(sectionDir, 'README.md'),
      `# ${section.name}\n\n本目录每个 \`.js\` 文件仅包含 **一个** 示例。\n\n## 示例列表\n\n${exampleLinks.join('\n')}\n\n## 运行\n\n${runHints}\n`
    );
  }

  await writeFileSafe(
    join(chapterDir, 'README.md'),
    `# ${chapter.title}\n\n## 小节\n\n${chapterSections.join('\n\n')}\n`
  );
}

const toc = allChapters
  .map((ch) => `## ${ch.title}\n\n[\`${ch.dir}\`](./${ch.dir}/)\n`)
  .join('\n');

await writeFileSafe(
  join(EXAMPLES, 'README.md'),
  `# 代码示例目录\n\n共 **${allChapters.length}** 章、**${sectionCount}** 个小节。\n\n**约定：每个 .js 文件只包含一个示例，不包含多个知识点。**\n\n${toc}\n`
);

console.log(`生成完成: ${allChapters.length} 章, ${sectionCount} 小节, ${fileCount} 个示例文件`);
console.log(`输出: ${EXAMPLES}`);
