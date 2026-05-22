/**
 * 第26章 模块 — 凑合的模块系统
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 26.2 手工模块 — 命名空间对象
 */
const MyApp = MyApp || {};
MyApp.utils = {
  formatDate(d) {
    return d.toISOString().slice(0, 10);
  },
};
MyApp.api = {
  base: '/api',
  get(path) {
    console.log('GET', this.base + path);
    return Promise.resolve({ ok: true });
  },
};
console.log('日期:', MyApp.utils.formatDate(new Date()));
MyApp.api.get('/users').then((r) => console.log('响应:', r));
console.log('问题: 依赖顺序靠 script 标签，易命名冲突');
