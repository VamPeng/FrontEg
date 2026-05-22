/**
 * 第20章 JavaScript API — Atomics (brief)
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.1 Atomics 与 SharedArrayBuffer — 多线程共享内存（简要）
 */
console.log('SharedArrayBuffer 需跨源隔离头(COOP/COEP)');
if (typeof SharedArrayBuffer === 'undefined') {
  console.log('当前环境无 SAB，仅了解 API');
} else {
  const sab = new SharedArrayBuffer(4);
  const ia = new Int32Array(sab);
  Atomics.store(ia, 0, 100);
  console.log('Atomics.load:', Atomics.load(ia, 0));
  Atomics.add(ia, 0, 5);
  console.log('Atomics.add 后:', Atomics.load(ia, 0));
}
console.log('典型场景: Worker 间高性能数值同步');
