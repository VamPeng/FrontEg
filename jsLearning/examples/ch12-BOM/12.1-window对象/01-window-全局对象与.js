/**
 * 第 12 章 BOM — 12.1 window 对象
 * 示例: 01-window-全局对象与.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-window-全局对象与.js
 */

/** 12.1 window 全局对象与对话框 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
  console.log(msg);
};
log('=== window ===');
log('globalThis === window: ' + (globalThis === window));
log('innerWidth x innerHeight: ' + window.innerWidth + ' x ' + window.innerHeight);
log('location.href 片段: ' + location.href.slice(0, 60) + '...');
log('open 新窗口需用户手势，此处仅说明 API');
log('moveTo/resizeTo 多数浏览器限制');
const timerId = window.setTimeout(() => log('setTimeout 100ms'), 100);
log('setTimeout id: ' + timerId);
window.clearTimeout(timerId);
log('已 clearTimeout');
log('requestAnimationFrame 用于动画帧');
log('window 对象同时是全局 this（非严格）');
log('子框架有独立 window，注意跨域');
