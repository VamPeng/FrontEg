/**
 * 第20章 JavaScript API — 跨上下文消息
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.2 跨上下文消息 — postMessage / MessageChannel
 */
const channel = new MessageChannel();
channel.port1.onmessage = (e) => {
  console.log('port1 收到:', e.data);
  channel.port1.postMessage({ reply: 'pong' });
};
channel.port2.onmessage = (e) => console.log('port2 收到:', e.data);
channel.port2.postMessage({ hello: 'from main' });
window.addEventListener('message', (e) => {
  if (e.data?.type === 'demo') console.log('window message:', e.data);
});
window.postMessage({ type: 'demo', value: 1 }, '*');
console.log('iframe/worker 间用 postMessage + origin 校验');
