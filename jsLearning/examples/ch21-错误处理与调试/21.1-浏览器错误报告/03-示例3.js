/**
 * 第21章 错误处理与调试 — 浏览器错误报告
 * 示例: 03-示例3.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 03-示例3.js
 */

/**
const logs = [];
  logs.push({ type: 'rejection', reason: String(e.reason) });
  console.log('未处理的 rejection:', e.reason);
  e.preventDefault();
});
Promise.reject('async-fail');
console.log('生产环境可上报 logs 到监控平台');
setTimeout(() => console.log('日志条数:', logs.length), 50);
