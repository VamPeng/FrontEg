/**
 * 第 12 章 BOM — 12.3 navigator 对象
 * 示例: 01-navigator-客户.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-navigator-客户.js
 */

/** 12.3 navigator 客户端信息 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const nav = navigator;
log('=== navigator ===');
log('userAgent: ' + nav.userAgent.slice(0, 80) + '...');
log('language: ' + nav.language);
log('languages: ' + [...(nav.languages || [])].join(', '));
log('onLine: ' + nav.onLine);
log('cookieEnabled: ' + nav.cookieEnabled);
log('platform: ' + (nav.platform || nav.userAgentData?.platform || 'N/A'));
if (nav.clipboard) log('clipboard API 可用');
else log('clipboard API 不可用');
log('geolocation 需 HTTPS 与用户授权');
log('serviceWorker 在 nav.serviceWorker');
log('现代检测优先能力而非 UA 字符串');
log('navigator.userAgentData 逐步替代 UA');
