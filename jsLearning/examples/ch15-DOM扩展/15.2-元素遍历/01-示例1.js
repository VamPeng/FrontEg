/**
 * 第15章 DOM扩展 — 元素遍历
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 15.2 元素遍历 — children / nextElementSibling
 */
const list = document.createElement('ul');
['a', 'b', 'c'].forEach((t) => {
  const li = document.createElement('li');
  li.textContent = t;
  list.appendChild(li);
});
document.body.appendChild(list);
const first = list.firstElementChild;
const second = first?.nextElementSibling;
console.log('firstElementChild:', first?.textContent);
console.log('nextElementSibling:', second?.textContent);
console.log('children 长度:', list.children.length);
for (const child of list.children) {
  console.log('  child:', child.textContent);
}
