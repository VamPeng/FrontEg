/**
 * 第15章 DOM扩展 — 专有扩展 (brief)
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 15.4 专有扩展 — 了解即可，现代项目优先标准 API
 * 如 children、innerText 等与 IE 时代的差异
 */
const info = {
  children: '仅元素子节点，不含文本节点',
  innerText: '渲染后可见文本，受 CSS 影响',
  textContent: '所有文本节点拼接，不受样式隐藏影响',
  contains: '节点是否包含另一节点',
};
console.log('专有/标准扩展对照:');
Object.entries(info).forEach(([k, v]) => console.log(' ', k + ':', v));
const el = { tagName: 'DIV', innerText: '可见', textContent: '全部文本' };
console.log('示例对象:', el);
console.log('建议: 新代码使用 Element API + classList + dataset');
