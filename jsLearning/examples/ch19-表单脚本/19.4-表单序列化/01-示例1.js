/**
 * 第19章 表单脚本 — 表单序列化
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 19.4 表单序列化 — FormData / URLSearchParams
 */
const form = document.createElement('form');
form.innerHTML = '<input name="q" value="js"><input name="page" value="1">';
const fd = new FormData(form);
const params = new URLSearchParams(fd);
console.log('FormData 条目:');
for (const [k, v] of fd) console.log(' ', k, '=', v);
console.log('URL 编码:', params.toString());
const json = Object.fromEntries(fd);
console.log('JSON 对象:', json);
console.log('fetch 提交: fetch(url, { method:"POST", body: fd })');
