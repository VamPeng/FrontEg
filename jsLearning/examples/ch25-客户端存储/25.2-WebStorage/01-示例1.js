/**
 * 第25章 客户端存储 — Web Storage
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 25.2 Web Storage — localStorage / sessionStorage
 */
localStorage.setItem('prefs', JSON.stringify({ lang: 'zh', fontSize: 14 }));
const prefs = JSON.parse(localStorage.getItem('prefs') || '{}');
console.log('localStorage prefs:', prefs);
sessionStorage.setItem('tabId', String(Date.now()));
console.log('sessionStorage tabId:', sessionStorage.getItem('tabId'));
window.addEventListener('storage', (e) => {
  console.log('storage 事件:', e.key, e.oldValue, '->', e.newValue);
});
console.log('容量约 5MB; 同步 API; 勿存敏感令牌');
