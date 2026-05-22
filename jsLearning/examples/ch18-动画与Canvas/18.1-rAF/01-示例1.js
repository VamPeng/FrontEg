/**
 * 第18章 动画与Canvas图形 — requestAnimationFrame
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 18.1 requestAnimationFrame — 与浏览器刷新同步
 */
let frame = 0;
let last = performance.now();
function loop(now) {
  frame++;
  const delta = now - last;
  last = now;
  if (frame <= 5) {
    console.log('帧', frame, '间隔 ms:', delta.toFixed(2));
    requestAnimationFrame(loop);
  } else {
    console.log('演示结束，共', frame, '帧');
  }
}
console.log('启动 rAF 循环（前 5 帧打印）');
if (typeof requestAnimationFrame === 'function') {
  requestAnimationFrame(loop);
} else {
  console.log('Node 环境无 rAF，浏览器中查看');
}
