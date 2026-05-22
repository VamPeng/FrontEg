/**
 * 第 2 章 HTML 中的 JavaScript — 2.2 行内代码与外部文件
 * 示例: 04-模拟外部模块组织.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 04-模拟外部模块组织.js
 */

/** 模拟外部模块组织 */
const modules = {
  utils: { format: (s) => s.trim().toLowerCase() },
  app: { init: () => console.log('应用初始化') },
};

console.log('\n模块化组织示例:');
console.log('  utils.format(" Hello "):', modules.utils.format(' Hello '));
modules.app.init();
