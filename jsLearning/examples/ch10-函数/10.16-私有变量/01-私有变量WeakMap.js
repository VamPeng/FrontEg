/**
 * 第 10 章 函数 — 10.16 私有变量
 * 示例: 01-私有变量WeakMap.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-私有变量WeakMap.js
 */

/** 10.16 私有变量：WeakMap / 闭包 / # 字段 */
const privateData = new WeakMap();
class AccountClosure {
  constructor(balance) {
    let _balance = balance;
    this.deposit = (n) => { _balance += n; };
    this.getBalance = () => _balance;
  }
}
console.log('=== 闭包私有 ===');
const acc = new AccountClosure(100);
acc.deposit(50);
console.log('余额:', acc.getBalance());
class AccountWeak {
  constructor(id) { privateData.set(this, { id }); }
  getId() { return privateData.get(this).id; }
}
console.log('WeakMap 私有 id:', new AccountWeak('u1').getId());
class AccountField {
  #balance = 0;
  deposit(n) { this.#balance += n; }
  get balance() { return this.#balance; }
}
const af = new AccountField();
af.deposit(200);
console.log('# 私有字段:', af.balance);
console.log('Symbol 作键：半私有（仍可通过 Symbol 访问）');
console.log('推荐: 现代用 #，库兼容用 WeakMap');
console.log('不要依赖 _ 前缀约定为真正私有');
