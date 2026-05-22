/**
 * 第 5 章 基本引用类型 — 5.1 Date
 * 示例: 01-Date-创建解析与格.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-Date-创建解析与格.js
 */

/** 5.1 Date 创建、解析与格式化 */
const now = new Date();
console.log('=== Date 基础 ===');
console.log('now:', now.toString());
console.log('ISO:', now.toISOString());
const parsed = Date.parse('2024-06-01T08:00:00');
console.log('Date.parse 毫秒:', parsed);
const d = new Date(parsed);
console.log('年月日:', d.getFullYear(), d.getMonth() + 1, d.getDate());
function pad(n) { return String(n).padStart(2, '0'); }
function formatDate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}
console.log('formatDate:', formatDate(d));
console.log('getTime():', d.getTime());
console.log('Date.now():', Date.now());
const utc = Date.UTC(2024, 5, 1);
console.log('Date.UTC 构造:', new Date(utc).toUTCString());
console.log('注意: getMonth() 从 0 开始');
