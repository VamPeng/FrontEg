/**
 * 第 1 章 什么是 JavaScript — 1.1 简短的历史回顾
 * 示例: 03-宿主环境决定可用的-AP.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 03-宿主环境决定可用的-AP.js
 */

/** 宿主环境决定可用的 API */
const hosts = ['浏览器', 'Node.js', 'Deno', '嵌入式引擎'];
console.log('\n常见宿主:', hosts.join(' | '));
console.log('核心语言在各宿主中一致，宿主 API 各不相同');
