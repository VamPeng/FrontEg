/**
 * 第17章 事件 — 事件处理程序
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 17.2 事件处理程序 — addEventListener / 委托
 */
const ul = document.createElement('ul');
ul.innerHTML = '<li data-id="1">A</li><li data-id="2">B</li><li data-id="3">C</li>';
document.getElementById('app')?.appendChild(ul);
ul.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li || !ul.contains(li)) return;
  console.log('委托点击 id:', li.dataset.id, '文本:', li.textContent);
});
const firstLi = ul.querySelector('li');
firstLi?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
console.log('推荐: addEventListener + 事件委托处理动态列表');
