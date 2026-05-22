/**
 * 第 12 章 BOM — 12.5 history 对象
 * 示例: 01-history-会话历史.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-history-会话历史.js
 */

/** 12.5 history 会话历史与 SPA 路由 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const hist = window.history;
log('=== history ===');
log('length: ' + hist.length);
log('state: ' + JSON.stringify(hist.state));
log('pushState 不刷新页面（演示）');
history.pushState({ page: 'demo' }, '', '#demo-page');
log('push 后 hash: ' + location.hash);
log('state 读取: ' + JSON.stringify(history.state));
window.addEventListener('popstate', (e) => {
  log('popstate: ' + JSON.stringify(e.state));
});
log('replaceState 替换当前条目');
history.replaceState({ page: 'replaced' }, '', '#replaced');
log('go/back/forward 按会话步进');
log('scrollRestoration: ' + hist.scrollRestoration);
log('SPA 框架基于 history + 动态渲染');
log('hash 路由用 location.hash 更简单');
log('同域限制: pushState URL 须同源');
