/**
 * 第 14 章 DOM — 14.3 DOMContentLoaded
 * 示例: 01-DOM-就绪与-load.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-DOM-就绪与-load.js
 */

/** 14.3 DOM 就绪与 load 事件 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
log('=== 文档加载 ===');
log('当前 readyState: ' + document.readyState);
log('DOMContentLoaded: HTML 解析完，外部资源可能未就绪');
log('load: 所有资源（img/css）加载完成');
document.addEventListener('DOMContentLoaded', () => {
  log('DOMContentLoaded 回调（若尚未触发）');
});
window.addEventListener('load', () => {
  log('window load 回调');
});
if (document.readyState === 'loading') {
  log('仍在 loading，监听 DOMContentLoaded');
} else {
  log('DOM 已就绪，脚本位于 body 末尾');
}
log('defer/module 脚本在 DOMContentLoaded 前执行');
log('async 脚本完成即执行，顺序不定');
log('推荐: 脚本放 body 末或 defer');
log('document.readystatechange 可监听状态变化');
log('interactive → complete 过渡');
