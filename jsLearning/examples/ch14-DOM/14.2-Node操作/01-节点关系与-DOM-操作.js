/**
 * 第 14 章 DOM — 14.2 Node 操作
 * 示例: 01-节点关系与-DOM-操作.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-节点关系与-DOM-操作.js
 */

/** 14.2 节点关系与 DOM 操作 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const box = document.createElement('div');
box.id = 'demo-box';
box.className = 'card';
const span = document.createElement('span');
span.textContent = '子节点';
box.appendChild(span);
output.appendChild(box);
log('=== 节点关系 ===');
log('parentNode: ' + (span.parentNode?.id ?? '无'));
log('nextSibling vs nextElementSibling');
log('firstChild 可能是文本节点');
log('firstElementChild: ' + box.firstElementChild?.textContent);
log('\n=== 修改 ===');
box.setAttribute('data-role', 'demo');
log('getAttribute data-role: ' + box.getAttribute('data-role'));
span.textContent = '已更新文本';
log('textContent: ' + span.textContent);
box.classList.add('active');
log('classList: ' + [...box.classList]);
const comment = document.createComment('注释节点');
box.appendChild(comment);
log('append 注释后 childNodes: ' + box.childNodes.length);
log('removeChild / replaceChild / cloneNode');
log('cloneNode(true) 深拷贝子树');
