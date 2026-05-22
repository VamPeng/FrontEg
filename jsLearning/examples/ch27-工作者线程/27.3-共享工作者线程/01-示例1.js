/**
 * 第27章 工作者线程 — 共享工作者线程
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 27.3 SharedWorker — 多页面共享（支持度有限）
 */
if (typeof SharedWorker === 'undefined') {
  console.log('当前浏览器不支持 SharedWorker 或需单独文件');
  console.log('概念: 多个浏览上下文连接同一 worker.port');
  console.log('new SharedWorker("shared.js"); worker.port.postMessage()');
} else {
  console.log('SharedWorker 用于跨标签页状态同步');
  console.log('实际项目更常用 BroadcastChannel 或 Service Worker');
}
