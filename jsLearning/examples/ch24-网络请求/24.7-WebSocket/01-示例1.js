/**
 * 第24章 网络请求与远程资源 — WebSocket (brief)
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 24.7 WebSocket — 全双工通道（简要）
 */
if (typeof WebSocket === 'undefined') {
  console.log('无 WebSocket');
} else {
  console.log('连接: const ws = new WebSocket(url)');
  console.log('ws.onopen / onmessage / onclose / onerror');
  console.log('ws.send(JSON.stringify({ type: "chat", text: "hi" }))');
  console.log('适用: 聊天、实时行情、协作编辑');
  console.log('注意: wss:// 与心跳重连、鉴权');
}
