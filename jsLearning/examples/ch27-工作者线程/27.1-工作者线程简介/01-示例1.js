/**
 * 第27章 工作者线程 — 工作者线程简介
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 27.1 Worker 简介 — 主线程与 Worker 分工
 */
console.log('主线程负责 DOM 与 UI');
console.log('Worker 在独立线程运行脚本，无 DOM 访问');
console.log('通信: postMessage / onmessage');
console.log('类型: Dedicated / Shared / Service Worker');
if (typeof Worker !== 'undefined') {
  console.log('当前环境支持 Dedicated Worker');
} else {
  console.log('Node 可用 worker_threads 模块（不同 API）');
}
