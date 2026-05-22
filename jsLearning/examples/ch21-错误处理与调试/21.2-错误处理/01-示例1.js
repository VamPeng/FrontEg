/**
 * 第21章 错误处理与调试 — 错误处理
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 21.2 错误处理 — try/catch / throw / 自定义 Error
 */
function parsePositiveInt(str) {
  const n = Number(str);
  if (Number.isNaN(n)) throw new TypeError('不是数字');
  if (n < 0) throw new RangeError('必须非负');
  return Math.floor(n);
}
const cases = ['42', 'x', '-1'];
for (const c of cases) {
  try {
    console.log('parse', c, '->', parsePositiveInt(c));
  } catch (e) {
    console.log('捕获', e.name + ':', e.message);
  } finally {
    console.log('  (finally 清理可选)');
  }
}
