/**
 * 第20章 JavaScript API — Encoding API
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.3 Encoding API — TextEncoder / TextDecoder
 */
const encoder = new TextEncoder();
const bytes = encoder.encode('你好 JS');
console.log('UTF-8 字节长度:', bytes.length, '前4字节:', [...bytes.slice(0, 4)]);
const decoder = new TextDecoder('utf-8');
console.log('解码:', decoder.decode(bytes));
const latin1 = new TextDecoder('iso-8859-1');
console.log('iso-8859-1 示例字节 65 ->', latin1.decode(new Uint8Array([65])));
console.log('用于 Streams、Fetch body、二进制协议');
