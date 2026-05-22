/**
 * 第 12 章 BOM — 12.2 location 对象
 * 示例: 01-location-URL.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-location-URL.js
 */

/** 12.2 location URL 解析与导航 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const loc = window.location;
log('=== location ===');
log('href: ' + loc.href);
log('protocol: ' + loc.protocol);
log('host: ' + loc.host);
log('pathname: ' + loc.pathname);
log('search: ' + (loc.search || '(空)'));
log('hash: ' + (loc.hash || '(空)'));
const params = new URLSearchParams(loc.search);
log('URLSearchParams 示例键数: ' + [...params.keys()].length);
log('assign/replace/reload 会导航（演示不调用）');
log('hash 变化不刷新页面 → 前端路由');
log('origin: ' + loc.origin);
log('解析 URL 推荐 URL / URLSearchParams API');
log('loc.href 读写均可改变当前页地址');
