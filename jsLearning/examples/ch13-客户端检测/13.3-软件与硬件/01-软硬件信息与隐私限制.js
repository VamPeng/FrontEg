/**
 * 第 13 章 客户端检测 — 13.3 软件与硬件检测
 * 示例: 01-软硬件信息与隐私限制.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-软硬件信息与隐私限制.js
 */

/** 13.3 软硬件信息与隐私限制 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
log('=== 软硬件 ===');
log('hardwareConcurrency: ' + navigator.hardwareConcurrency);
log('deviceMemory: ' + (navigator.deviceMemory ?? '不可用'));
log('maxTouchPoints: ' + navigator.maxTouchPoints);
log('connection: ' + (navigator.connection?.effectiveType ?? '不可用'));
if (navigator.getBattery) {
  navigator.getBattery().then((b) => {
    log('电池 charging: ' + b.charging + ' level: ' + b.level);
  });
} else log('getBattery 不可用');
log('permissions API 查询相机/麦克风');
log('隐私: 指纹信息受限制越来越多');
log('不应依赖精确硬件做核心逻辑');
log('适配: 减动画、降分辨率、懒加载');
log('matchMedia(prefers-reduced-motion) 等');
