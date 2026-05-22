/**
 * 第20章 JavaScript API — Web Cryptography (brief)
 * 示例: 02-示例2.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 02-示例2.js
 */

/**
  const data = new TextEncoder().encode('hello');
  const hex = [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
  console.log('SHA-256:', hex.slice(0, 32) + '...');
}
await digestDemo();
console.log('密钥生成/加解密需安全上下文(HTTPS)');
