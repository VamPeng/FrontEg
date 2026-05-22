/**
 * 第 2 章 HTML 中的 JavaScript — 2.4 noscript 元素
 * 示例: 02-noscript-典型用.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-noscript-典型用.js
 */

/** noscript 典型用途 */
const useCases = [
  '提示用户启用 JavaScript',
  '提供纯 HTML 降级表单',
  '展示静态替代内容',
];

log('\nnoscript 适用场景:');
useCases.forEach((u, i) => log(`  ${i + 1}. ${u}`));
