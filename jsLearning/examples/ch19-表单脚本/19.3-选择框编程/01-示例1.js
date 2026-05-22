/**
 * 第19章 表单脚本 — 选择框编程
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 19.3 选择框 — select options / selectedIndex
 */
const select = document.createElement('select');
['北京', '上海', '深圳'].forEach((city, i) => {
  const opt = document.createElement('option');
  opt.value = String(i);
  opt.textContent = city;
  select.appendChild(opt);
});
select.selectedIndex = 1;
document.getElementById('app')?.appendChild(select);
console.log('selectedIndex:', select.selectedIndex);
console.log('选中项文本:', select.options[select.selectedIndex].text);
console.log('选中 value:', select.value);
select.multiple = true;
console.log('多选模式:', select.multiple);
