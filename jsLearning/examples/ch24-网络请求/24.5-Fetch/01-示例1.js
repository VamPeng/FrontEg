/**
 * 第24章 网络请求与远程资源 — Fetch API
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 24.5 Fetch API — Request / Response / Headers
 */
async function demo() {
  const res = await fetch('https://httpbin.org/get?demo=1');
  console.log('status:', res.status, 'ok:', res.ok);
  console.log('Content-Type:', res.headers.get('content-type'));
  const data = await res.json();
  console.log('origin:', data.origin || data.url);
}
if (typeof fetch === 'function') {
  demo().catch((e) => console.log('fetch 失败(可能离线):', e.message));
} else {
  console.log('无 fetch API');
}
console.log('Fetch 返回 Promise; 仅网络错误 reject，4xx/5xx 需检查 ok');
