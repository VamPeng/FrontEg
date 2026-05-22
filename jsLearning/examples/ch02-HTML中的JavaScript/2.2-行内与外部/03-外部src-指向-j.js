/**
 * 第 2 章 HTML 中的 JavaScript — 2.2 行内代码与外部文件
 * 示例: 03-外部src-指向-j.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 03-外部src-指向-j.js
 */

/** 外部：src 指向 .js 文件，可缓存、可维护、关注点分离 */
const externalBenefits = [
  '浏览器可缓存，减少重复下载',
  'HTML 与 JS 分离，团队协作更清晰',
  '支持压缩与 CDN 分发',
  '便于 lint 与单元测试',
];

console.log('内联示例:', inlineExample);
console.log('\n外部文件优势:');
externalBenefits.forEach((b, i) => console.log(`  ${i + 1}. ${b}`));
