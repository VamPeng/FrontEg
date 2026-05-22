/**
 * 第24章 网络请求与远程资源 — CORS说明
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 24.3 跨源资源共享 — 简单请求与预检
 */
const corsNotes = {
  simple: ['GET/POST/HEAD', '有限 Content-Type', '无自定义头触发预检'],
  preflight: 'OPTIONS 请求，服务器返回 Access-Control-Allow-*',
  credentials: '携带 Cookie 需 Allow-Credentials 且不能用 * 源',
};
console.log('简单请求:', corsNotes.simple.join('; '));
console.log('预检:', corsNotes.preflight);
console.log('凭证:', corsNotes.credentials);
console.log('服务端设置: Access-Control-Allow-Origin, Methods, Headers');
console.log('客户端 fetch credentials: "include" 时需注意同源策略');
