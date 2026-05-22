/**
 * 第21章 错误处理与调试 — 旧版 IE 的常见错误
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 21.4 旧版 IE 错误 — 了解历史问题
 */
const legacyIssues = [
  { name: '成员不存在', ie: '对象不支持此属性或方法', fix: '特性检测 in 运算符' },
  { name: '未定义变量', ie: ''xxx' 未定义', fix: '严格模式 + ESLint' },
  { name: 'JSON 未原生', ie: '需 json2.js', fix: '现代浏览器原生 JSON' },
  { name: 'attachEvent', ie: '仅 IE', fix: 'addEventListener' },
];
legacyIssues.forEach((item, i) => {
  console.log(i + 1 + '.', item.name);
  console.log('   IE:', item.ie);
  console.log('   现代:', item.fix);
});
console.log('新项目可忽略 IE，关注 evergreen 浏览器');
