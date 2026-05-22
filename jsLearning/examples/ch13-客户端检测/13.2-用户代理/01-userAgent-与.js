/**
 * 第 13 章 客户端检测 — 13.2 用户代理检测
 * 示例: 01-userAgent-与.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-userAgent-与.js
 */

/** 13.2 userAgent 与 Client Hints */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const ua = navigator.userAgent;
log('=== UA 字符串 ===');
log('长度: ' + ua.length);
log('含 Chrome: ' + /Chrome/i.test(ua));
log('含 Mobile: ' + /Mobile/i.test(ua));
log('含 Edg: ' + /Edg/i.test(ua));
if (navigator.userAgentData) {
  log('userAgentData.brands: ' + JSON.stringify(navigator.userAgentData.brands));
}
log('\n问题: UA 可伪造、版本滞后');
log('Chrome 逐步冻结 UA 细节');
log('推荐 Client Hints: Sec-CH-UA-*');
log('仅在无法能力检测时考虑 UA');
log('服务器端 UA 解析同样脆弱');
log('渐进增强 + 特性检测是正道');
log('documentMode 等 IE 检测已过时');
