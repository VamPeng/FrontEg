/**
 * 第28章 最佳实践 — 可维护性
 * 示例: 03-好-纯函数-明确模.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 03-好-纯函数-明确模.js
 */

/** 好: 纯函数 + 明确模块边界 */
function createUserService(storage) {
  return {
    save(user) {
      storage.setItem('user', JSON.stringify(user));
      return user;
    },
    load() {
      const raw = storage.getItem('user');
      return raw ? JSON.parse(raw) : null;
    },
  };
}
const mem = new Map();
const storage = { setItem: (k, v) => mem.set(k, v), getItem: (k) => mem.get(k) };
const users = createUserService(storage);
users.save({ name: 'Bob' });
console.log('load:', users.load());
console.log('原则: 松散耦合、避免魔法数、有意义命名、适度注释');
