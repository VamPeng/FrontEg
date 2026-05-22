/**
 * 第 1 章 什么是 JavaScript — 1.2 JavaScript 实现
 * 示例: 01-核心DOMBOM-三.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-核心DOMBOM-三.js
 */

/** 1.2 核心、DOM、BOM 三层分工演示 */
const implementation = {
  ecmaScript: {
    examples: ['let/const', 'Promise', 'class', '箭头函数'],
    spec: 'ECMA-262',
  },
  dom: {
    examples: ['document.querySelector', 'addEventListener', 'createElement'],
    spec: 'DOM Living Standard',
  },
  bom: {
    examples: ['window', 'location', 'history', 'navigator'],
    spec: 'HTML 标准中的 BOM 部分',
  },
};

function describeLayer(name, layer) {
  console.log(`\n【${name}】`);
  console.log('  规范:', layer.spec);
  console.log('  示例 API:', layer.examples.join(', '));
}

describeLayer('ECMAScript 核心', implementation.ecmaScript);
describeLayer('文档对象模型', implementation.dom);
describeLayer('浏览器对象模型', implementation.bom);
