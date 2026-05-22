/**
 * 第19章 表单脚本 — 文本框编程
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 19.2 文本框 — value / selection / 校验
 */
const input = document.createElement('input');
input.type = 'text';
input.value = 'hello@world';
document.getElementById('app')?.appendChild(input);
input.setSelectionRange(0, 5);
console.log('选中:', input.value.substring(input.selectionStart, input.selectionEnd));
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log('邮箱格式合法?', emailRe.test('test@example.com'));
console.log('当前值合法?', emailRe.test(input.value));
input.addEventListener('input', () => {
  input.setCustomValidity(emailRe.test(input.value) ? '' : '邮箱格式不正确');
  console.log('checkValidity:', input.checkValidity(), input.validationMessage);
});
input.dispatchEvent(new Event('input'));
