/**
 * 第17章 事件 — 内存与性能
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 17.5 内存与性能 — 事件委托、及时移除监听
 */
const handlers = new Map();
function on(el, type, fn) {
  el.addEventListener(type, fn);
  handlers.set(fn, { el, type, fn });
}
function off(fn) {
  const h = handlers.get(fn);
  if (h) {
    h.el.removeEventListener(h.type, h.fn);
    handlers.delete(fn);
    console.log('已移除监听');
  }
}
const root = document.getElementById('app');
const handler = () => console.log('点击');
on(root, 'click', handler);
root?.click();
off(handler);
console.log('技巧: 委托减少监听器数量; 页面卸载前 removeEventListener');
console.log('技巧: 防抖节流处理 scroll/resize/input');
