/**
 * 第 13 章 客户端检测 — 13.1 能力检测
 * 示例: 01-特性检测优于浏览器嗅探.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-特性检测优于浏览器嗅探.js
 */

/** 13.1 特性检测优于浏览器嗅探 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
function hasFeature(test) {
  try { return test(); } catch { return false; }
}
log('=== 能力检测 ===');
log('localStorage: ' + hasFeature(() => 'localStorage' in window && !!localStorage));
log('fetch: ' + hasFeature(() => typeof fetch === 'function'));
log('IntersectionObserver: ' + ('IntersectionObserver' in window));
log('Promise: ' + (typeof Promise === 'function'));
log('optional chaining 语法需编译或新引擎');
const canvas = document.createElement('canvas');
log('canvas 2d: ' + !!canvas.getContext?.('2d'));
log('原则: if (obj.method) 再用，并提供降级');
log('Modernizr 等库可批量检测');
log('检测实现而非浏览器名字');
log('UA 不可靠，能力检测可维护');
