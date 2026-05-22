/**
 * 第22章 处理XML — 浏览器对 XSLT 的支持
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 22.3 XSLT — XSLTProcessor 转换（了解）
 */
if (typeof XSLTProcessor === 'undefined') {
  console.log('环境无 XSLTProcessor');
} else {
  const xml = '<data><name>Test</name></data>';
  const xsl = '<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"><xsl:template match="/"><out><xsl:value-of select="data/name"/></out></xsl:template></xsl:stylesheet>';
  const xmlDoc = new DOMParser().parseFromString(xml, 'application/xml');
  const xslDoc = new DOMParser().parseFromString(xsl, 'application/xml');
  const proc = new XSLTProcessor();
  proc.importStylesheet(xslDoc);
  const frag = proc.transformToFragment(xmlDoc, document);
  console.log('转换结果文本:', frag?.textContent?.trim());
}
console.log('现代 Web 更多用 JSON API 而非 XSLT');
