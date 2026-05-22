/**
 * 第22章 处理XML — 浏览器对 XML DOM 的支持
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 22.1 XML DOM — DOMParser / XMLSerializer
 */
const xml = '<books><book id="1"><title>JS</title></book></books>';
const doc = new DOMParser().parseFromString(xml, 'application/xml');
const parseError = doc.querySelector('parsererror');
if (parseError) console.log('解析错误');
const book = doc.querySelector('book');
const title = doc.querySelector('title');
console.log('book id:', book?.getAttribute('id'));
console.log('title 文本:', title?.textContent);
const back = new XMLSerializer().serializeToString(doc);
console.log('序列化长度:', back.length);
