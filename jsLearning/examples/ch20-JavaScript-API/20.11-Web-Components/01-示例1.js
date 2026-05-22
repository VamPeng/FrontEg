/**
 * 第20章 JavaScript API — Web Components
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.11 Web 组件 — Custom Elements + Shadow DOM
 */
class UserCard extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    const name = this.getAttribute('name') || '匿名';
    shadow.innerHTML = `<style>:host{display:block;padding:8px;border:1px solid #ccc}</style><strong>${name}</strong>`;
    console.log('UserCard 已挂载:', name);
  }
}
if (!customElements.get('user-card')) {
  customElements.define('user-card', UserCard);
}
const card = document.createElement('user-card');
card.setAttribute('name', '红宝书');
document.getElementById('app')?.appendChild(card);
console.log('Shadow DOM 封装样式与 DOM 结构');
