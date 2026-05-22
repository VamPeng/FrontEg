/**
 * 第27章 工作者线程 — 专用工作者线程
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 27.2 Dedicated Worker — 重计算不阻塞 UI
 */
const workerCode = `
  self.onmessage = (e) => {
    const n = e.data;
    let sum = 0;
    for (let i = 0; i < n; i++) sum += i;
    self.postMessage({ sum });
  };
`;
const blob = new Blob([workerCode], { type: 'application/javascript' });
const url = URL.createObjectURL(blob);
const worker = new Worker(url);
worker.onmessage = (e) => {
  console.log('Worker 返回 sum:', e.data.sum);
  worker.terminate();
  URL.revokeObjectURL(url);
};
worker.postMessage(1e7);
console.log('已发送 1e7 到 Worker，主线程继续运行');
