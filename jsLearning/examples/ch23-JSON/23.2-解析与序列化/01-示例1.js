/**
 * 第23章 JSON — 解析与序列化
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 23.2 JSON.parse / stringify — reviver / replacer
 */
const raw = '{"name":"Bob","created":"2024-01-15T00:00:00.000Z","score":90}';
const obj = JSON.parse(raw, (key, value) => {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return new Date(value);
  }
  return value;
});
console.log('created 类型:', obj.created instanceof Date ? 'Date' : typeof obj.created);
const out = JSON.stringify(obj, (key, value) => {
  if (key === 'score') return undefined;
  return value;
}, 2);
console.log('replacer 过滤 score:\n', out);
try {
  JSON.parse('{ bad }');
} catch (e) {
  console.log('解析失败:', e.message);
}
