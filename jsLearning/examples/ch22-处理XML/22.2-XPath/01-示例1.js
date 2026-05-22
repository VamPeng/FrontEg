/**
 * 第22章 处理XML — 浏览器对 XPath 的支持
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 22.2 XPath — evaluate 查询 XML
 */
const xml = '<root><item id="a">1</item><item id="b">2</item></root>';
const doc = new DOMParser().parseFromString(xml, 'application/xml');
const result = doc.evaluate(
  '//item[@id="b"]',
  doc,
  null,
  XPathResult.FIRST_ORDERED_NODE_TYPE,
  null
);
const node = result.singleNodeValue;
console.log('XPath 命中:', node?.textContent);
const all = doc.evaluate('//item', doc, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
console.log('item 数量:', all.snapshotLength);
