/**
 * 第 12 章 BOM — 12.4 screen 对象
 * 示例: 01-screen-屏幕与显示.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-screen-屏幕与显示.js
 */

/** 12.4 screen 屏幕与显示信息 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const scr = window.screen;
log('=== screen ===');
log('width x height: ' + scr.width + ' x ' + scr.height);
log('availWidth x availHeight: ' + scr.availWidth + ' x ' + scr.availHeight);
log('colorDepth: ' + scr.colorDepth);
log('pixelDepth: ' + scr.pixelDepth);
log('orientation.type: ' + (scr.orientation?.type ?? '未知'));
log('devicePixelRatio: ' + window.devicePixelRatio);
log('inner vs screen:  viewport 小于物理屏');
log('matchMedia 响应式更可靠');
const mq = window.matchMedia('(max-width: 768px)');
log('matchMedia mobile: ' + mq.matches);
log('Screen API 只读，不能改系统分辨率');
log('多屏 window.screenLeft/Top 窗口位置');
log('设计移动优先，用 CSS 媒体查询为主');
