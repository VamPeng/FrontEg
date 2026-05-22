/**
 * 第20章 JavaScript API — Web Cryptography (brief)
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
  const data = new TextEncoder().encode('hello');
 * 20.12 Web Cryptography — crypto.subtle 摘要（简要）
 */
async function digestDemo() {
  if (!globalThis.crypto?.subtle) {
    console.log('无 subtle 加密 API');
    return;
  }
  const hash = await crypto.subtle.digest('SHA-256', data);
