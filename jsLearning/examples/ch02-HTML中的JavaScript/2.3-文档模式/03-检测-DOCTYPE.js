/**
 * 第 2 章 HTML 中的 JavaScript — 2.3 文档模式
 * 示例: 03-检测-DOCTYPE.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 03-检测-DOCTYPE.js
 */

/** 检测 DOCTYPE */
const dt = document.doctype;
if (dt) {
  log('\nDOCTYPE: ' + dt.name);
  log('publicId: ' + (dt.publicId || '(空)'));
} else {
  log('\n警告: 未检测到 DOCTYPE');
}

log('\n务必使用: <!DOCTYPE html>');
