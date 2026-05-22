/**
 * 第 2 章 HTML 中的 JavaScript — 2.3 文档模式
 * 示例: 02-混杂模式下的经典差异.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-混杂模式下的经典差异.js
 */

/** 混杂模式下的经典差异 */
const quirks = [
  '盒模型：width 包含 padding/border',
  '百分比高度：相对父元素计算方式不同',
  '某些选择器与事件行为不一致',
];

log('\n混杂模式历史问题:');
quirks.forEach((q) => log('  • ' + q));
