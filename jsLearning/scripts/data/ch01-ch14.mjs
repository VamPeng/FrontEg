/**
 * 《JavaScript高级程序设计》第4版 — 第1–14章示例元数据
 * 共 14 章、68 个小节
 * 生成: node scripts/data/_gen-ch01-ch14.mjs
 */
export const chapters = [
  {
    dir: "ch01-什么是JavaScript",
    title: "第 1 章 什么是 JavaScript",
    sections: [
      {
        dir: "1.1-历史",
        name: "1.1 简短的历史回顾",
        code: `/** 1.1 JavaScript 与 ECMAScript 的历史脉络 */
const timeline = [
  { year: 1995, event: 'Brendan Eich 在 Netscape 10 天内创造 JavaScript' },
  { year: 1997, event: 'ECMA-262 首版，JavaScript 标准化为 ECMAScript' },
  { year: 2009, event: 'ES5 发布，严格模式与 JSON 原生支持' },
  { year: 2015, event: 'ES6/ES2015：let、class、Promise、模块' },
  { year: 2020, event: 'ES2020：可选链 ?.、空值合并 ??、BigInt' },
];

console.log('=== JavaScript 发展时间线 ===');
timeline.forEach(({ year, event }) => {
  console.log(\`[\${year}] \${event}\`);
});

/** ECMAScript 是语言规范，JavaScript 是商业实现名 */
const layers = {
  core: 'ECMAScript — 语法、类型、语句、关键字',
  dom: 'DOM — 文档对象模型 API',
  bom: 'BOM — 浏览器对象模型（window、location 等）',
};

console.log('\\n=== 三层实现 ===');
Object.entries(layers).forEach(([k, v]) => console.log(\`  \${k}: \${v}\`));

/** 宿主环境决定可用的 API */
const hosts = ['浏览器', 'Node.js', 'Deno', '嵌入式引擎'];
console.log('\\n常见宿主:', hosts.join(' | '));
console.log('核心语言在各宿主中一致，宿主 API 各不相同');`,
        browser: false
      },
      {
        dir: "1.2-JavaScript实现",
        name: "1.2 JavaScript 实现",
        code: `/** 1.2 核心、DOM、BOM 三层分工演示 */
const implementation = {
  ecmaScript: {
    examples: ['let/const', 'Promise', 'class', '箭头函数'],
    spec: 'ECMA-262',
  },
  dom: {
    examples: ['document.querySelector', 'addEventListener', 'createElement'],
    spec: 'DOM Living Standard',
  },
  bom: {
    examples: ['window', 'location', 'history', 'navigator'],
    spec: 'HTML 标准中的 BOM 部分',
  },
};

function describeLayer(name, layer) {
  console.log(\`\\n【\${name}】\`);
  console.log('  规范:', layer.spec);
  console.log('  示例 API:', layer.examples.join(', '));
}

describeLayer('ECMAScript 核心', implementation.ecmaScript);
describeLayer('文档对象模型', implementation.dom);
describeLayer('浏览器对象模型', implementation.bom);

/** Node.js 仅有核心 + Node API，无 DOM/BOM */
const nodeCaps = { hasDOM: false, hasBOM: false, hasFS: true };
const browserCaps = { hasDOM: true, hasBOM: true, hasFS: false };
console.log('\\n=== 宿主能力对比 ===');
console.log('Node.js:', nodeCaps);
console.log('浏览器:', browserCaps);`,
        browser: false
      },
      {
        dir: "1.3-版本",
        name: "1.3 JavaScript 版本",
        code: `/** 1.3 ES 版本与特性对照 */
const esVersions = [
  { ver: 'ES5', year: 2009, features: ['strict', 'JSON', 'Array方法增强'] },
  { ver: 'ES2015', year: 2015, features: ['let/const', 'class', 'Promise', '模块'] },
  { ver: 'ES2017', year: 2017, features: ['async/await', 'Object.values/entries'] },
  { ver: 'ES2020', year: 2020, features: ['?.', '??', 'BigInt', 'globalThis'] },
  { ver: 'ES2022', year: 2022, features: ['at()', 'class fields', 'top-level await'] },
];

console.log('=== ECMAScript 版本特性 ===');
for (const { ver, year, features } of esVersions) {
  console.log(\`\${ver} (\${year}): \${features.join(' · ')}\`);
}

/** 检测当前引擎支持的语法（Node 环境） */
const checks = [
  { name: '可选链', test: () => eval('({a:1})?.a') },
  { name: '空值合并', test: () => eval('null ?? "default"') },
  { name: 'BigInt', test: () => typeof BigInt(1) === 'bigint' },
  { name: 'globalThis', test: () => typeof globalThis === 'object' },
];

console.log('\\n=== 当前运行时特性检测 ===');
checks.forEach(({ name, test }) => {
  let ok = false;
  try { ok = !!test(); } catch { ok = false; }
  console.log(\`  \${name}: \${ok ? '✓ 支持' : '✗ 不支持'}\`);
});`,
        browser: false
      }
    ]
  },
  {
    dir: "ch02-HTML中的JavaScript",
    title: "第 2 章 HTML 中的 JavaScript",
    sections: [
      {
        dir: "2.1-script元素",
        name: "2.1 script 元素",
        code: `/** 2.1 script 加载策略说明（在浏览器中运行） */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
  console.log(msg);
};

log('当前脚本以 type="module" 加载（默认 defer 行为）');
log('document.readyState: ' + document.readyState);

const strategies = [
  { attr: '(无)', behavior: '阻塞解析，立即下载并执行' },
  { attr: 'async', behavior: '异步下载，完成即执行，顺序不确定' },
  { attr: 'defer', behavior: '异步下载，DOM 解析后按序执行' },
  { attr: 'type=module', behavior: '默认 defer，严格模式，支持 import' },
];

log('\\n=== script 属性对比 ===');
strategies.forEach(({ attr, behavior }) => log(\`  \${attr}: \${behavior}\`));

/** 动态创建 script 元素 */
const btn = document.createElement('button');
btn.textContent = '动态加载脚本';
btn.onclick = () => {
  const s = document.createElement('script');
  s.src = 'data:text/javascript,console.log("动态脚本已执行")';
  s.onload = () => log('动态脚本 onload 触发');
  document.body.appendChild(s);
};
output.appendChild(btn);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>2.1 script 元素</title>
</head>
<body>
  <div id="output"></div>
  <!-- async: 异步下载，下载完立即执行，可能乱序，不保证 DOM 就绪 -->
  <!-- <script async src="other.js"></script> -->
  <!-- defer: 异步下载，DOM 解析完成后按文档顺序执行 -->
  <!-- <script defer src="other.js"></script> -->
  <!-- 无属性: 阻塞 HTML 解析，下载并执行后才继续解析 -->
  <!-- <script src="blocking.js"></script> -->
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "2.2-行内与外部",
        name: "2.2 行内代码与外部文件",
        code: `/** 2.2 内联脚本 vs 外部文件 */
console.log('=== 内联 vs 外部脚本 ===');

/** 内联：写在 HTML 中，无法缓存，维护困难 */
const inlineExample = 'onclick="alert(1)" 或 <script>代码</script>';

/** 外部：src 指向 .js 文件，可缓存、可维护、关注点分离 */
const externalBenefits = [
  '浏览器可缓存，减少重复下载',
  'HTML 与 JS 分离，团队协作更清晰',
  '支持压缩与 CDN 分发',
  '便于 lint 与单元测试',
];

console.log('内联示例:', inlineExample);
console.log('\\n外部文件优势:');
externalBenefits.forEach((b, i) => console.log(\`  \${i + 1}. \${b}\`));

/** 模拟外部模块组织 */
const modules = {
  utils: { format: (s) => s.trim().toLowerCase() },
  app: { init: () => console.log('应用初始化') },
};

console.log('\\n模块化组织示例:');
console.log('  utils.format(" Hello "):', modules.utils.format(' Hello '));
modules.app.init();

/** 最佳实践：生产环境使用打包后的外部文件 */
console.log('\\n推荐: 开发用 ES Module，生产用打包 + 哈希文件名');`,
        browser: false
      },
      {
        dir: "2.3-文档模式",
        name: "2.3 文档模式",
        code: `/** 2.3 标准模式 vs 混杂模式 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};

const mode = document.compatMode;
log('document.compatMode: ' + mode);
log(mode === 'CSS1Compat' ? '→ 标准模式（有 DOCTYPE html）' : '→ 混杂模式（Quirks Mode）');

/** 混杂模式下的经典差异 */
const quirks = [
  '盒模型：width 包含 padding/border',
  '百分比高度：相对父元素计算方式不同',
  '某些选择器与事件行为不一致',
];

log('\\n混杂模式历史问题:');
quirks.forEach((q) => log('  • ' + q));

/** 检测 DOCTYPE */
const dt = document.doctype;
if (dt) {
  log('\\nDOCTYPE: ' + dt.name);
  log('publicId: ' + (dt.publicId || '(空)'));
} else {
  log('\\n警告: 未检测到 DOCTYPE');
}

log('\\n务必使用: <!DOCTYPE html>');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "2.4-noscript",
        name: "2.4 noscript 元素",
        code: `/** 2.4 noscript 渐进增强 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};

log('JavaScript 已启用 — 本演示脚本正在运行');
log('若禁用 JS，<noscript> 内的内容会显示');

/** noscript 典型用途 */
const useCases = [
  '提示用户启用 JavaScript',
  '提供纯 HTML 降级表单',
  '展示静态替代内容',
];

log('\\nnoscript 适用场景:');
useCases.forEach((u, i) => log(\`  \${i + 1}. \${u}\`));

/** 检测脚本是否可用（用于渐进增强） */
const jsEnabled = true;
document.documentElement.classList.add(jsEnabled ? 'js' : 'no-js');
log('\\n<html> classList: ' + document.documentElement.className);
log('CSS 可用 .js / .no-js 切换样式');

/** 无障碍：核心内容不应仅依赖脚本 */
log('\\n原则: 核心功能应有无 JS 降级方案');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch03-语言基础",
    title: "第 3 章 语言基础",
    sections: [
      {
        dir: "3.1-语法",
        name: "3.1 语法",
        code: `/** 3.1 JavaScript 语法基础 */
'use strict';
const userName = 'Alice';
const $root = { id: 1 };
const sum = 1 + 2;
console.log('=== 语法要素 ===');
console.log('标识符 userName:', userName);
console.log('合法 $ 开头:', $root.id);
console.log('表达式 sum:', sum);
if (true) {
  const blockScoped = '块级变量';
  console.log('块内 const:', blockScoped);
}
function strictDemo() {
  'use strict';
  return this === undefined;
}
console.log('严格模式 this:', strictDemo());
const config = { env: 'dev', debug: true };
const tags = ['js', 'syntax'];
console.log('对象字面量:', JSON.stringify(config));
console.log('数组字面量:', tags.join(', '));
console.log('模板字符串:', \`Hello \${userName}\`);
const 变量 = 'Unicode 标识符合法';
console.log('中文标识符:', 变量);
console.log('建议: 始终使用严格模式 + 显式分号');`,
        browser: false
      },
      {
        dir: "3.2-关键字与保留字",
        name: "3.2 关键字与保留字",
        code: `/** 3.2 关键字、保留字与合法命名 */
const keywords = ['break', 'case', 'catch', 'class', 'const', 'continue'];
const future = ['enum', 'implements', 'interface', 'package', 'private'];
console.log('=== 关键字示例 ===');
console.log('部分关键字:', keywords.join(', '));
console.log('严格模式保留:', future.slice(0, 3).join(', '));
const validNames = ['userName', '_private', '$element', 'item2'];
validNames.forEach((n) => console.log('  合法:', n));
const invalid = ['2fast', 'class-name', 'let'];
console.log('\\n非法标识符（勿用）:', invalid.join(', '));
function demoLetConst() {
  let mutable = 1;
  mutable = 2;
  const FIXED = 10;
  console.log('let 可改:', mutable, 'const 绑定不可改:', FIXED);
  return mutable;
}
demoLetConst();
console.log('\\n注意: await/yield 在特定上下文也是关键字');
console.log('命名建议: 驼峰变量、大写常量、动词开头函数名');
console.log('3.2 关键字与保留字 — 补充演示 1');
console.log('3.2 关键字与保留字 — 补充演示 2');
console.log('3.2 关键字与保留字 — 补充演示 3');
console.log('3.2 关键字与保留字 — 补充演示 4');
console.log('3.2 关键字与保留字 — 补充演示 5');`,
        browser: false
      },
      {
        dir: "3.3-变量",
        name: "3.3 变量",
        code: `/** 3.3 var / let / const 与暂时性死区 */
console.log('=== 变量声明对比 ===');
function varHoist() {
  console.log('var 提升:', typeof hoistedVar);
  var hoistedVar = '已赋值';
  if (true) {
    var leak = 'var 无块级作用域';
  }
  console.log('var 泄漏到函数:', leak);
}
varHoist();
function letDemo() {
  let count = 0;
  for (let i = 0; i < 3; i++) count += i;
  console.log('let 块级循环 sum:', count);
}
letDemo();
const PI = 3.14159;
const user = { name: 'Bob' };
user.name = 'Carol';
console.log('const 对象属性可改:', user.name);
console.log('const 原始值不可重新赋值');
try {
  eval('let x = 1; console.log(x); let x = 2;');
} catch (e) {
  console.log('重复 let 报错:', e.name);
}
console.log('\\n最佳实践: 默认 const，需重新赋值时用 let，避免 var');`,
        browser: false
      },
      {
        dir: "3.4-数据类型",
        name: "3.4 数据类型",
        code: `/** 3.4 八种数据类型与类型检测 */
const samples = {
  undefined: undefined,
  null: null,
  boolean: true,
  number: 42,
  bigint: 100n,
  string: 'hello',
  symbol: Symbol('id'),
  object: { a: 1 },
};
console.log('=== typeof 检测 ===');
Object.entries(samples).forEach(([k, v]) => {
  console.log(\`  \${k}: typeof = \${typeof v}\`);
});
console.log('\\n特殊: typeof null ===', typeof null);
function getType(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  return typeof v;
}
console.log('getType(null):', getType(null));
console.log('getType([]):', getType([]));
const str = 'text';
const num = Number('123');
const bool = Boolean(0);
console.log('\\n显式转换:', num, bool, String(42));
console.log('==  vs ===');
console.log('  0 == false:', 0 == false);
console.log('  0 === false:', 0 === false);
console.log('  null == undefined:', null == undefined);
console.log('  null === undefined:', null === undefined);`,
        browser: false
      },
      {
        dir: "3.5-操作符",
        name: "3.5 操作符",
        code: `/** 3.5 算术、逻辑、空值合并与可选链 */
const a = 10, b = 3;
console.log('=== 算术 ===');
console.log('a+b=', a + b, 'a/b=', (a / b).toFixed(2), 'a**b=', a ** b);
console.log('\\n=== 逻辑与短路 ===');
const name = '';
const display = name || '访客';
const safe = name ?? '默认名';
console.log('|| 空串→', display);
console.log('?? 仅 null/undefined→', safe);
const user = { profile: { city: '上海' } };
console.log('可选链 ?.:', user.profile?.city);
console.log('缺失链 ?.:', user.address?.zip ?? '无邮编');
console.log('\\n=== 位与赋值 ===');
console.log('5 & 3 =', 5 & 3, '5 | 3 =', 5 | 3);
let n = 5;
n += 2;
console.log('n += 2 →', n);
console.log('三元:', a > b ? 'a大' : 'b大');
console.log('优先级: ?? 低于 ||，必要时加括号');
console.log('3.5 操作符 — 补充演示 1');
console.log('3.5 操作符 — 补充演示 2');
console.log('3.5 操作符 — 补充演示 3');
console.log('3.5 操作符 — 补充演示 4');
console.log('3.5 操作符 — 补充演示 5');`,
        browser: false
      },
      {
        dir: "3.6-语句",
        name: "3.6 语句",
        code: `/** 3.6 流程控制语句 */
console.log('=== if / else ===');
const score = 85;
let grade;
if (score >= 90) grade = 'A';
else if (score >= 80) grade = 'B';
else grade = 'C';
console.log('分数', score, '等级', grade);
console.log('\\n=== switch ===');
const day = 3;
let label;
switch (day) {
  case 1: label = '周一'; break;
  case 3: label = '周三'; break;
  default: label = '其他';
}
console.log('day', day, '→', label);
console.log('\\n=== for / while ===');
let sum = 0;
for (let i = 1; i <= 5; i++) sum += i;
console.log('1..5 求和:', sum);
let j = 0;
while (j < 3) { console.log('while j=', j); j++; }
console.log('\\n=== break / continue ===');
for (let k = 0; k < 5; k++) {
  if (k === 2) continue;
  if (k === 4) break;
  console.log('  k =', k);
}
console.log('do-while 至少执行一次');`,
        browser: false
      },
      {
        dir: "3.7-函数",
        name: "3.7 函数",
        code: `/** 3.7 函数声明、参数与返回值 */
function add(x, y) {
  return x + y;
}
console.log('=== 函数基础 ===');
console.log('add(2,3):', add(2, 3));
function greet(name = '访客', prefix = '您好') {
  return \`\${prefix}, \${name}!\`;
}
console.log('默认参数:', greet());
console.log('传入参数:', greet('小明', '欢迎'));
function restSum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log('剩余参数:', restSum(1, 2, 3, 4));
const square = function (n) { return n * n; };
console.log('函数表达式 square(5):', square(5));
(function msg() {
  console.log('立即执行函数表达式 IIFE 预热');
})();
function outer() {
  function inner() { return '闭包预备'; }
  return inner();
}
console.log('嵌套函数:', outer());
console.log('函数是一等公民，可赋值、传参、返回');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch04-变量作用域与内存",
    title: "第 4 章 变量、作用域与内存",
    sections: [
      {
        dir: "4.1-原始值与引用值",
        name: "4.1 原始值与引用值",
        code: `/** 4.1 值类型按值复制，引用类型共享引用 */
let num1 = 5;
let num2 = num1;
num2 = 10;
console.log('=== 原始值 ===');
console.log('num1:', num1, 'num2:', num2, '(互不影响)');
const obj1 = { count: 1 };
const obj2 = obj1;
obj2.count = 99;
console.log('\\n=== 引用值 ===');
console.log('obj1.count:', obj1.count, '(obj2 修改同步)');
let obj3 = obj1;
obj3 = { count: 0 };
console.log('obj3 重新赋值后 obj1.count 仍为:', obj1.count);
function mutate(o) { o.x = 1; }
function reassign(o) { o = { x: 2 }; }
const target = {};
mutate(target);
console.log('mutate 改属性:', target);
reassign(target);
console.log('reassign 换引用无效:', target);
console.log('\\n结论: 传递的是值的拷贝（原始）或引用（对象）');
console.log('4.1 原始值与引用值 — 补充演示 1');
console.log('4.1 原始值与引用值 — 补充演示 2');
console.log('4.1 原始值与引用值 — 补充演示 3');`,
        browser: false
      },
      {
        dir: "4.2-执行上下文与作用域",
        name: "4.2 执行上下文与作用域",
        code: `/** 4.2 作用域链与块级作用域 */
const globalVar = '全局';
function outer() {
  const outerVar = '外层';
  function inner() {
    const innerVar = '内层';
    console.log('可访问:', globalVar, outerVar, innerVar);
  }
  inner();
}
console.log('=== 作用域链 ===');
outer();
console.log('\\n=== 块级作用域 ===');
if (true) {
  let block = 'let 块内';
  const also = 'const 块内';
  console.log(block, also);
}
console.log('for 循环 let 绑定独立迭代变量');
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log('  let i=', i), 0);
}
var funcScoped = '函数级';
function scopeTest() {
  console.log('函数内可访问 var:', funcScoped);
}
scopeTest();
console.log('\\n词法作用域: 函数定义位置决定能访问哪些变量');
console.log('TDZ: let/const 声明前访问会 ReferenceError');`,
        browser: false
      },
      {
        dir: "4.3-垃圾回收",
        name: "4.3 垃圾回收",
        code: `/** 4.3 标记清除与常见内存泄漏 */
console.log('=== 垃圾回收 ===');
console.log('主流: 标记-清除（Mark-Sweep）');
console.log('V8 分代: 新生代 Scavenge，老生代 Mark-Sweep + 压缩');
let cache = { data: new Array(1000).fill(0) };
console.log('cache 长度:', cache.data.length);
cache = null;
console.log('cache = null 后对象可被回收（无其他引用）');
console.log('\\n=== 泄漏场景 ===');
const leaks = [
  '未清除的 setInterval / setTimeout',
  '闭包持有大对象引用',
  'DOM 引用未释放（已从文档移除仍被 JS 引用）',
  '全局变量意外累积',
];
leaks.forEach((l, i) => console.log(\`  \${i + 1}. \${l}\`));
function safeTimer(fn, ms) {
  const id = setTimeout(fn, ms);
  return () => clearTimeout(id);
}
const cancel = safeTimer(() => console.log('不会泄漏的定时器'), 100);
console.log('\\n修复: 组件卸载时 clearTimer、WeakMap 存 DOM 元数据');
cancel();
console.log('WeakMap 键必须是对象，键无强引用时可被 GC');
console.log('4.3 垃圾回收 — 补充演示 1');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch05-基本引用类型",
    title: "第 5 章 基本引用类型",
    sections: [
      {
        dir: "5.1-Date",
        name: "5.1 Date",
        code: `/** 5.1 Date 创建、解析与格式化 */
const now = new Date();
console.log('=== Date 基础 ===');
console.log('now:', now.toString());
console.log('ISO:', now.toISOString());
const parsed = Date.parse('2024-06-01T08:00:00');
console.log('Date.parse 毫秒:', parsed);
const d = new Date(parsed);
console.log('年月日:', d.getFullYear(), d.getMonth() + 1, d.getDate());
function pad(n) { return String(n).padStart(2, '0'); }
function formatDate(date) {
  return \`\${date.getFullYear()}-\${pad(date.getMonth()+1)}-\${pad(date.getDate())} \${pad(date.getHours())}:\${pad(date.getMinutes())}:\${pad(date.getSeconds())}\`;
}
console.log('formatDate:', formatDate(d));
console.log('getTime():', d.getTime());
console.log('Date.now():', Date.now());
const utc = Date.UTC(2024, 5, 1);
console.log('Date.UTC 构造:', new Date(utc).toUTCString());
console.log('注意: getMonth() 从 0 开始');
console.log('5.1 Date — 补充演示 1');
console.log('5.1 Date — 补充演示 2');
console.log('5.1 Date — 补充演示 3');
console.log('5.1 Date — 补充演示 4');
console.log('5.1 Date — 补充演示 5');
console.log('5.1 Date — 补充演示 6');`,
        browser: false
      },
      {
        dir: "5.2-RegExp",
        name: "5.2 RegExp",
        code: `/** 5.2 正则表达式 test、exec 与捕获组 */
const emailRe = /^[\\w.-]+@[\\w.-]+\\.\\w{2,}$/;
const phoneRe = /^1[3-9]\\d{9}$/;
console.log('=== RegExp 验证 ===');
console.log('邮箱 test:', emailRe.test('user@example.com'));
console.log('邮箱 fail:', emailRe.test('bad-email'));
console.log('手机 test:', phoneRe.test('13800138000'));
const text = 'Order 2024-001 total 99.50';
const idRe = /Order (\\d{4}-\\d{3}) total (\\d+\\.\\d{2})/;
const m = idRe.exec(text);
if (m) {
  console.log('\\nexec 捕获:');
  console.log('  全文:', m[0]);
  console.log('  订单号:', m[1]);
  console.log('  金额:', m[2]);
}
console.log('\\n标志: g 全局 i 忽略大小写 m 多行');
const re = /a/g;
console.log('matchAll 计数:', [...'aba'.matchAll(re)].length);
console.log('replace:', 'hello world'.replace(/world/, 'JS'));
console.log('split:', 'a,b,c'.split(/,/));
console.log('5.2 RegExp — 补充演示 1');
console.log('5.2 RegExp — 补充演示 2');
console.log('5.2 RegExp — 补充演示 3');
console.log('5.2 RegExp — 补充演示 4');`,
        browser: false
      },
      {
        dir: "5.3-包装类型",
        name: "5.3 原始值包装类型",
        code: `/** 5.3 String/Number/Boolean 包装对象 */
const str = 'hello';
console.log('=== 自动装箱 ===');
console.log('str.length:', str.length);
console.log('str.toUpperCase():', str.toUpperCase());
console.log('typeof str:', typeof str);
const wrapped = new String('hi');
console.log('new String typeof:', typeof wrapped);
console.log('值相等 str===wrapped:', str === 'hello');
const num = 3.14159;
console.log('\\nNumber 方法:');
console.log('toFixed(2):', num.toFixed(2));
console.log('isNaN(abc):', Number.isNaN(Number('abc')));
console.log('parseInt ff:', parseInt('0xff', 16));
const flag = true;
console.log('\\nBoolean:', Boolean(0), Boolean(''));
console.log('!! 转布尔:', !!'text', !!0);
console.log('避免 new String/Number/Boolean — 用字面量');
console.log('null/undefined 无包装方法，访问会报错');
console.log('5.3 原始值包装类型 — 补充演示 1');
console.log('5.3 原始值包装类型 — 补充演示 2');
console.log('5.3 原始值包装类型 — 补充演示 3');
console.log('5.3 原始值包装类型 — 补充演示 4');
console.log('5.3 原始值包装类型 — 补充演示 5');
console.log('5.3 原始值包装类型 — 补充演示 6');`,
        browser: false
      },
      {
        dir: "5.4-单例内置",
        name: "5.4 单例内置对象",
        code: `/** 5.4 Global、Math 等单例内置对象 */
console.log('=== Global ===');
console.log('globalThis === global:', globalThis === global);
console.log('encodeURI:', encodeURI('中文 path'));
console.log('decodeURI:', decodeURIComponent('%E4%B8%AD'));
console.log('parseFloat:', parseFloat('3.14px'));
console.log('isNaN 与 Number.isNaN 区别');
console.log('  isNaN("x"):', isNaN('x'));
console.log('  Number.isNaN(NaN):', Number.isNaN(NaN));
console.log('\\n=== Math ===');
console.log('Math.PI:', Math.PI);
console.log('Math.max(1,5,3):', Math.max(1, 5, 3));
console.log('Math.floor(3.7):', Math.floor(3.7));
console.log('Math.random 整数 1-6:', Math.floor(Math.random() * 6) + 1);
function rad(deg) { return deg * Math.PI / 180; }
console.log('45° 弧度:', rad(45).toFixed(4));
console.log('Math.trunc / sign / cbrt 等 ES6+ 方法');
console.log('URI 编码勿用于 encodeURIComponent 已含特殊字符的整体');
console.log('5.4 单例内置对象 — 补充演示 1');
console.log('5.4 单例内置对象 — 补充演示 2');
console.log('5.4 单例内置对象 — 补充演示 3');
console.log('5.4 单例内置对象 — 补充演示 4');
console.log('5.4 单例内置对象 — 补充演示 5');
console.log('5.4 单例内置对象 — 补充演示 6');
console.log('5.4 单例内置对象 — 补充演示 7');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch06-集合引用类型",
    title: "第 6 章 集合引用类型",
    sections: [
      {
        dir: "6.1-Object",
        name: "6.1 Object",
        code: `/** 6.1 对象创建、属性与 Object 静态方法 */
const person = { name: 'Alice', age: 30 };
person.city = '北京';
console.log('=== 对象基础 ===');
console.log('person:', JSON.stringify(person));
console.log('键:', Object.keys(person));
console.log('值:', Object.values(person));
Object.defineProperty(person, 'id', {
  value: 1, writable: false, enumerable: true,
});
console.log('defineProperty id:', person.id);
const merged = Object.assign({}, person, { role: 'dev' });
console.log('assign 合并:', merged.role);
const frozen = Object.freeze({ x: 1 });
console.log('freeze 后不可改属性');
console.log('hasOwn:', person.hasOwnProperty('name'));
for (const [k, v] of Object.entries(person)) {
  console.log(\`  \${k}: \${v}\`);
}
console.log('展开:', { ...person, age: 31 });
console.log('6.1 Object — 补充演示 1');
console.log('6.1 Object — 补充演示 2');
console.log('6.1 Object — 补充演示 3');
console.log('6.1 Object — 补充演示 4');
console.log('6.1 Object — 补充演示 5');`,
        browser: false
      },
      {
        dir: "6.2-Array",
        name: "6.2 Array",
        files: [
          {
            filename: "01-创建与length.js",
            code: `/** 6.2 数组创建与 length */
const nums = [3, 1, 4, 1, 5];
console.log('原数组:', nums);
console.log('length:', nums.length);`
          },
          {
            filename: "02-push-pop.js",
            code: `/** 6.2 变异方法 push / pop */
const nums = [3, 1, 4, 1, 5];
nums.push(9);
console.log('push(9):', nums);
console.log('pop():', nums.pop(), '→ 数组:', nums);`
          },
          {
            filename: "03-map.js",
            code: `/** 6.2 迭代方法 map */
const nums = [3, 1, 4, 1, 5];
const doubled = nums.map((n) => n * 2);
console.log('map *2:', doubled);`
          },
          {
            filename: "04-filter.js",
            code: `/** 6.2 迭代方法 filter */
const nums = [3, 1, 4, 1, 5];
const evens = nums.filter((n) => n % 2 === 0);
console.log('filter 偶数:', evens);`
          },
          {
            filename: "05-reduce.js",
            code: `/** 6.2 迭代方法 reduce */
const nums = [3, 1, 4, 1, 5];
const total = nums.reduce((a, b) => a + b, 0);
console.log('reduce 求和:', total);`
          },
          {
            filename: "06-find-includes.js",
            code: `/** 6.2 find 与 includes */
const nums = [3, 1, 4, 1, 5];
console.log('find >3:', nums.find((n) => n > 3));
console.log('includes(4):', nums.includes(4));`
          },
          {
            filename: "07-slice-sort-at.js",
            code: `/** 6.2 slice、sort、at */
const nums = [3, 1, 4, 1, 5];
console.log('slice(0,3):', nums.slice(0, 3));
console.log('sort:', [...nums].sort((a, b) => a - b));
console.log('at(-1):', nums.at(-1));`
          }
        ],
        browser: false
      },
      {
        dir: "6.3-定型数组",
        name: "6.3 定型数组",
        code: `/** 6.3 TypedArray 与 ArrayBuffer */
const buffer = new ArrayBuffer(16);
console.log('=== 二进制数据 ===');
console.log('ArrayBuffer 字节:', buffer.byteLength);
const int32 = new Int32Array(buffer);
int32[0] = 42;
int32[1] = 100;
console.log('Int32Array:', [...int32]);
const float64 = new Float64Array(4);
float64.set([1.1, 2.2, 3.3]);
console.log('Float64Array:', [...float64]);
const fromArr = new Int8Array([1, -1, 127]);
console.log('from 数组:', [...fromArr]);
console.log('BYTES_PER_ELEMENT:', Int32Array.BYTES_PER_ELEMENT);
const view = new DataView(buffer);
view.setInt16(0, 256);
console.log('DataView getInt16:', view.getInt16(0));
console.log('用途: WebGL、文件解析、网络协议');
console.log('与普通 Array 不同: 固定类型、连续内存');
console.log('Uint8Array 常用于 Blob/File 处理');
console.log('6.3 定型数组 — 补充演示 1');
console.log('6.3 定型数组 — 补充演示 2');
console.log('6.3 定型数组 — 补充演示 3');
console.log('6.3 定型数组 — 补充演示 4');
console.log('6.3 定型数组 — 补充演示 5');`,
        browser: false
      },
      {
        dir: "6.4-Map",
        name: "6.4 Map",
        code: `/** 6.4 Map 键值集合 */
const map = new Map();
map.set('name', 'Alice');
map.set(42, '数字键');
map.set({ id: 1 }, '对象键');
console.log('=== Map ===');
console.log('size:', map.size);
console.log('get name:', map.get('name'));
console.log('has 42:', map.has(42));
for (const [k, v] of map) {
  console.log('  条目:', k, '→', v);
}
const fromEntries = new Map([['a', 1], ['b', 2]]);
console.log('from entries:', [...fromEntries.keys()]);
map.delete(42);
console.log('delete 后 size:', map.size);
const counts = new Map();
['a', 'b', 'a', 'c', 'a'].forEach((c) => {
  counts.set(c, (counts.get(c) || 0) + 1);
});
console.log('计数 Map:', Object.fromEntries(counts));
console.log('Map vs Object: 任意键、有序、size 属性');
console.log('6.4 Map — 补充演示 1');
console.log('6.4 Map — 补充演示 2');
console.log('6.4 Map — 补充演示 3');`,
        browser: false
      },
      {
        dir: "6.5-WeakMap",
        name: "6.5 WeakMap",
        code: `/** 6.5 WeakMap 弱引用键 */
const wm = new WeakMap();
let obj = { id: 1 };
wm.set(obj, { meta: '私有元数据' });
console.log('=== WeakMap ===');
console.log('get:', wm.get(obj));
console.log('has:', wm.has(obj));
obj = null;
console.log('obj=null 后键可被 GC（无 size/forEach）');
console.log('\\n典型场景:');
console.log('  1. DOM 节点挂私有数据');
console.log('  2. 对象扩展字段不污染属性');
console.log('  3. 缓存计算结果，对象销毁即释放');
function privateStore() {
  const store = new WeakMap();
  return {
    set(target, data) { store.set(target, data); },
    get(target) { return store.get(target); },
  };
}
const ps = privateStore();
const node = { tag: 'div' };
ps.set(node, { clicks: 0 });
console.log('私有 store:', ps.get(node));
console.log('键必须是对象或 Symbol（部分引擎）');`,
        browser: false
      },
      {
        dir: "6.6-Set",
        name: "6.6 Set",
        code: `/** 6.6 Set 唯一值集合 */
const set = new Set([1, 2, 2, 3, 3, 3]);
console.log('=== Set 去重 ===');
console.log('原数组去重:', [...set]);
set.add(4);
set.add(1);
console.log('add 后:', [...set]);
console.log('size:', set.size);
console.log('has 2:', set.has(2));
set.delete(2);
console.log('delete 2:', [...set]);
const union = new Set([...set, ...new Set([3, 5, 6])]);
console.log('并集:', [...union]);
const arr = [1, 2, 2, 3, 1, 4];
const unique = [...new Set(arr)];
console.log('数组去重:', unique);
for (const v of set) console.log('  值:', v);
console.log('Set vs Array: 唯一性、has O(1) 平均');
console.log('WeakSet: 弱引用对象集合，类似 WeakMap');
console.log('6.6 Set — 补充演示 1');
console.log('6.6 Set — 补充演示 2');
console.log('6.6 Set — 补充演示 3');
console.log('6.6 Set — 补充演示 4');
console.log('6.6 Set — 补充演示 5');
console.log('6.6 Set — 补充演示 6');`,
        browser: false
      },
      {
        dir: "6.7-WeakSet",
        name: "6.7 WeakSet",
        code: `/** 6.7 WeakSet 弱引用对象集 */
const ws = new WeakSet();
let item = { name: 'temp' };
ws.add(item);
console.log('=== WeakSet ===');
console.log('has item:', ws.has(item));
const other = { name: 'other' };
ws.add(other);
console.log('不可遍历、无 size');
item = null;
console.log('item 置 null 后可被回收');
console.log('\\n用途:');
console.log('  标记对象已处理（如循环引用检测）');
console.log('  存储临时对象集合');
function markProcessed(obj, registry) {
  registry.add(obj);
  return registry.has(obj);
}
const processed = new WeakSet();
const task = { id: 1 };
console.log('已处理?', markProcessed(task, processed));
console.log('再次检查:', processed.has(task));
console.log('与 Set 区别: 只能存对象、弱引用');
console.log('适合 DOM 节点或临时对象生命周期管理');
console.log('6.7 WeakSet — 补充演示 1');`,
        browser: false
      },
      {
        dir: "6.8-迭代与扩展",
        name: "6.8 迭代与扩展操作",
        code: `/** 6.8 解构、展开与迭代协议 */
const [first, second, ...rest] = [10, 20, 30, 40];
console.log('=== 数组解构 ===');
console.log('first:', first, 'rest:', rest);
const { name, age, ...others } = { name: 'Bob', age: 25, city: '上海' };
console.log('对象解构:', name, age, others);
const arr1 = [1, 2];
const merged = [...arr1, 3, ...[4, 5]];
console.log('展开合并:', merged);
function sum(a, b, c) { return a + b + c; }
console.log('展开传参:', sum(...[1, 2, 3]));
const iterable = {
  *[Symbol.iterator]() {
    yield 1; yield 2; yield 3;
  },
};
console.log('自定义可迭代:', [...iterable]);
const map = new Map([['x', 1], ['y', 2]]);
console.log('Map 迭代:', [...map.entries()]);
console.log('for-of 消费任何实现 Symbol.iterator 的对象');
console.log('剩余/rest 必须位于解构最后');
console.log('6.8 迭代与扩展操作 — 补充演示 1');
console.log('6.8 迭代与扩展操作 — 补充演示 2');
console.log('6.8 迭代与扩展操作 — 补充演示 3');
console.log('6.8 迭代与扩展操作 — 补充演示 4');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch07-迭代器与生成器",
    title: "第 7 章 迭代器与生成器",
    sections: [
      {
        dir: "7.1-理解迭代",
        name: "7.1 理解迭代",
        code: `/** 7.1 迭代 vs 循环索引 */
const arr = ['a', 'b', 'c'];
console.log('=== 传统 for ===');
for (let i = 0; i < arr.length; i++) {
  console.log('  index', i, arr[i]);
}
console.log('\\n=== for-of 迭代 ===');
for (const v of arr) console.log('  value', v);
console.log('\\n可迭代对象:', typeof arr[Symbol.iterator]);
const iter = arr[Symbol.iterator]();
console.log('手动 next:', iter.next());
console.log('手动 next:', iter.next());
console.log('字符串也可迭代:');
for (const ch of 'JS') console.log('  char', ch);
console.log('Map/Set 默认迭代 entries/values');
const set = new Set([1, 2]);
console.log('Set for-of:', [...set]);
console.log('迭代统一消费数据，与实现解耦');
console.log('for-in 遍历可枚举属性，数组慎用');
console.log('7.1 理解迭代 — 补充演示 1');
console.log('7.1 理解迭代 — 补充演示 2');
console.log('7.1 理解迭代 — 补充演示 3');
console.log('7.1 理解迭代 — 补充演示 4');
console.log('7.1 理解迭代 — 补充演示 5');
console.log('7.1 理解迭代 — 补充演示 6');`,
        browser: false
      },
      {
        dir: "7.2-迭代器模式",
        name: "7.2 迭代器模式",
        code: `/** 7.2 自定义迭代器 */
class Range {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }
  [Symbol.iterator]() {
    let cur = this.start;
    const end = this.end;
    return {
      next() {
        if (cur <= end) return { value: cur++, done: false };
        return { done: true };
      },
    };
  }
}
console.log('=== Range 迭代器 ===');
for (const n of new Range(1, 5)) console.log('  n=', n);
console.log('展开:', [...new Range(3, 6)]);
const manual = new Range(1, 2)[Symbol.iterator]();
console.log('next():', manual.next(), manual.next(), manual.next());
console.log('迭代器协议: { next() → { value, done } }');
console.log('可迭代协议: 有 [Symbol.iterator] 方法');
console.log('解构消费:', (() => {
  const [a, b] = [...new Range(10, 11)];
  return [a, b];
})());
console.log('与生成器相比，手写 next 更灵活但更冗长');`,
        browser: false
      },
      {
        dir: "7.3-生成器",
        name: "7.3 生成器",
        code: `/** 7.3 生成器函数与 yield */
function* fibonacci(limit) {
  let a = 0, b = 1;
  while (a < limit) {
    yield a;
    [a, b] = [b, a + b];
  }
}
console.log('=== 斐波那契生成器 ===');
for (const n of fibonacci(100)) console.log(' ', n);
function* gen2() { yield 1; yield 2; return 'done'; }
const g = gen2();
console.log('\\nnext 序列:', g.next(), g.next(), g.next());
function* inner() { yield 'a'; yield 'b'; }
function* outer() { yield* inner(); yield 'c'; }
console.log('yield* 委托:', [...outer()]);
const infinite = function* () { let i = 0; while (true) yield i++; };
const inf = infinite();
console.log('惰性无限:', inf.next().value, inf.next().value);
console.log('生成器返回迭代器，暂停/恢复执行');
console.log('可用于异步流程（配合 yield Promise）');
console.log('7.3 生成器 — 补充演示 1');
console.log('7.3 生成器 — 补充演示 2');
console.log('7.3 生成器 — 补充演示 3');
console.log('7.3 生成器 — 补充演示 4');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch08-对象类与OOP",
    title: "第 8 章 对象、类与面向对象编程",
    sections: [
      {
        dir: "8.1-理解对象",
        name: "8.1 理解对象",
        code: `/** 8.1 属性描述符与对象不变性 */
const obj = {};
Object.defineProperty(obj, 'readOnly', {
  value: 42,
  writable: false,
  enumerable: true,
  configurable: false,
});
console.log('=== 属性描述符 ===');
console.log('readOnly:', obj.readOnly);
console.log('descriptor:', Object.getOwnPropertyDescriptor(obj, 'readOnly'));
Object.defineProperty(obj, 'computed', {
  get() { return this._v ?? 0; },
  set(v) { this._v = v; },
  enumerable: true,
});
obj.computed = 10;
console.log('accessor computed:', obj.computed);
const sealed = Object.seal({ a: 1 });
console.log('seal: 不可增删属性');
const frozen = Object.freeze({ b: 2 });
console.log('freeze: 不可改属性值');
console.log('preventExtensions 禁止新增');
console.log('hasOwn / in / Object.keys 区别');
console.log('in 查原型链, hasOwnProperty 仅自有');`,
        browser: false
      },
      {
        dir: "8.2-创建对象",
        name: "8.2 创建对象",
        code: `/** 8.2 工厂、构造函数与 Object.create */
function createPerson(name, age) {
  return { name, age, greet() { return \`我是\${this.name}\`; } };
}
console.log('=== 工厂模式 ===');
console.log(createPerson('Alice', 30).greet());
function Person(name) {
  this.name = name;
}
Person.prototype.sayHi = function () { return 'Hi ' + this.name; };
const p = new Person('Bob');
console.log('\\n构造函数 + 原型:', p.sayHi());
console.log('instanceof:', p instanceof Person);
const proto = { role: 'guest' };
const child = Object.create(proto);
child.name = 'Carol';
console.log('\\nObject.create:', child.name, child.role);
console.log('原型链:', Object.getPrototypeOf(p) === Person.prototype);
const mix = Object.assign({}, createPerson('D', 1), { extra: true });
console.log('assign 混合:', mix.name, mix.extra);
console.log('现代推荐: class 语法（见 8.4）');
console.log('new 四步: 对象、原型、绑定 this、返回');
console.log('8.2 创建对象 — 补充演示 1');
console.log('8.2 创建对象 — 补充演示 2');
console.log('8.2 创建对象 — 补充演示 3');`,
        browser: false
      },
      {
        dir: "8.3-继承",
        name: "8.3 继承",
        code: `/** 8.3 原型链与组合继承 */
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return this.name + ' 叫'; };
function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () {
  return Animal.prototype.speak.call(this) + ' 汪汪';
};
console.log('=== 组合继承 ===');
const d = new Dog('旺财', '柴犬');
console.log(d.speak());
console.log('breed:', d.breed);
console.log('instanceof Animal:', d instanceof Animal);
console.log('instanceof Dog:', d instanceof Dog);
console.log('\\n原型链查找:');
console.log('d.speak → Dog.prototype → Animal.prototype');
console.log('ES6 class extends 语法糖覆盖上述模式');
console.log('避免仅原型继承引用类型共享问题');
console.log('Object.setPrototypeOf 可运行时改链（性能慎用）');
console.log('8.3 继承 — 补充演示 1');
console.log('8.3 继承 — 补充演示 2');`,
        browser: false
      },
      {
        dir: "8.4-类",
        name: "8.4 类",
        code: `/** 8.4 ES6 class 语法 */
class Shape {
  constructor(color) { this.color = color; }
  describe() { return \`\${this.color} 形状\`; }
}
class Circle extends Shape {
  #radius;
  constructor(color, radius) {
    super(color);
    this.#radius = radius;
  }
  area() { return Math.PI * this.#radius ** 2; }
  describe() { return super.describe() + \` 半径\${this.#radius}\`; }
}
console.log('=== class ===');
const c = new Circle('红', 5);
console.log(c.describe());
console.log('面积:', c.area().toFixed(2));
console.log('static 示例:');
class Util { static id = 0; static next() { return ++Util.id; } }
console.log('Util.next():', Util.next(), Util.next());
console.log('私有字段 #radius 外部不可访问');
console.log('extends + super 调用父类构造与方法');
console.log('类声明不会提升（与函数声明不同）');
console.log('本质仍是原型继承的语法糖');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch09-代理与反射",
    title: "第 9 章 代理与反射",
    sections: [
      {
        dir: "9.1-代理基础",
        name: "9.1 代理基础",
        code: `/** 9.1 Proxy 基本用法 */
const target = { name: 'Alice', age: 30 };
const handler = {
  get(obj, prop) {
    console.log('  get', prop);
    return prop in obj ? obj[prop] : '未知';
  },
  set(obj, prop, value) {
    console.log('  set', prop, '=', value);
    obj[prop] = value;
    return true;
  },
};
const proxy = new Proxy(target, handler);
console.log('=== Proxy 基础 ===');
console.log('proxy.name:', proxy.name);
proxy.city = '北京';
console.log('target:', JSON.stringify(target));
console.log('Proxy 可拦截 13 种操作');
console.log('常见 trap: get/set/has/deleteProperty');
console.log('revocable 可撤销代理');
const { proxy: p2, revoke } = Proxy.revocable({ x: 1 }, {});
console.log('revocable x:', p2.x);
revoke();
console.log('撤销后访问会 TypeError');
console.log('不改变目标对象 API，透明插入逻辑');`,
        browser: false
      },
      {
        dir: "9.2-代理捕获器",
        name: "9.2 代理捕获器",
        code: `/** 9.2 常用捕获器 apply/construct/ownKeys */
function sum(a, b) { return a + b; }
const loggedSum = new Proxy(sum, {
  apply(target, thisArg, args) {
    console.log('  apply 参数:', args);
    return target.apply(thisArg, args);
  },
});
console.log('=== apply trap ===');
console.log('结果:', loggedSum(2, 3));
class Person {
  constructor(name) { this.name = name; }
}
const LoggedPerson = new Proxy(Person, {
  construct(target, args) {
    console.log('  construct:', args);
    return new target(...args);
  },
});
const p = new LoggedPerson('Bob');
console.log('实例:', p.name);
const obj = { a: 1, b: 2 };
const hidden = new Proxy(obj, {
  ownKeys(t) { return Object.keys(t).filter((k) => k !== 'b'); },
});
console.log('ownKeys 过滤:', Object.keys(hidden));
console.log('has/deleteProperty 控制 in 与 delete');
console.log('getOwnPropertyDescriptor 可虚拟属性');
console.log('Vue3 响应式基于 Proxy');`,
        browser: false
      },
      {
        dir: "9.3-反射",
        name: "9.3 反射",
        code: `/** 9.3 Reflect 与 Proxy 配合 */
const user = { name: 'Carol' };
const proxy = new Proxy(user, {
  get(t, p, r) {
    console.log('Reflect.get', String(p));
    return Reflect.get(t, p, r);
  },
  set(t, p, v, r) {
    if (p === 'age' && typeof v !== 'number') return false;
    return Reflect.set(t, p, v, r);
  },
});
console.log('=== Reflect ===');
console.log('proxy.name:', proxy.name);
console.log('set age 字符串:', Reflect.set(proxy, 'age', 'x'));
console.log('set age 数字:', Reflect.set(proxy, 'age', 28));
console.log('Reflect.has:', Reflect.has(user, 'name'));
console.log('Reflect.deleteProperty');
console.log('Reflect.ownKeys:', Reflect.ownKeys(user));
console.log('Reflect.construct / apply 对应 new 与调用');
console.log('默认行为封装，trap 中复用默认逻辑');
console.log('Reflect 方法返回值多为 boolean/值，便于判断');
console.log('与 Object 部分方法类似但接收 receiver');
console.log('9.3 反射 — 补充演示 1');
console.log('9.3 反射 — 补充演示 2');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch10-函数",
    title: "第 10 章 函数",
    sections: [
      {
        dir: "10.1-箭头",
        name: "10.1 箭头函数",
        code: `/** 10.1 箭头函数语法与 this 绑定 */
const add = (a, b) => a + b;
console.log('=== 箭头函数 ===');
console.log('add(1,2):', add(1, 2));
const double = (x) => x * 2;
console.log('double(5):', double(5));
const makeCounter = () => {
  let n = 0;
  return () => ++n;
};
const counter = makeCounter();
console.log('闭包计数:', counter(), counter());
const obj = {
  name: 'obj',
  regular: function () { return this.name; },
  arrow: () => this,
};
console.log('regular this.name:', obj.regular());
console.log('箭头无自己的 this，词法绑定');
console.log('无 arguments，用 rest 代替');
const rest = (...args) => args.length;
console.log('rest 参数个数:', rest(1, 2, 3));
console.log('不能 new 箭头函数，无 prototype');
console.log('适合回调、短表达式、需固定外层 this');
console.log('10.1 箭头函数 — 补充演示 1');`,
        browser: false
      },
      {
        dir: "10.2-函数名",
        name: "10.2 函数名",
        code: `/** 10.2 函数名与 name 属性 */
function declared() { return 1; }
const expressed = function () { return 2; };
const arrow = () => 3;
const obj = {
  method() { return 4; },
  ['computed' + 'Name']() { return 5; },
};
console.log('=== function.name ===');
console.log('declared:', declared.name);
console.log('expressed:', expressed.name);
console.log('arrow:', arrow.name);
console.log('method:', obj.method.name);
console.log('computed:', obj.computedName.name);
const named = function myFn() {};
console.log('显式函数名:', named.name);
console.log('name 可用于调试栈与递归');
console.log('getter/setter 也有 name');
console.log('bind 后 name 带 bound 前缀');
const bound = declared.bind(null);
console.log('bound name:', bound.name);
console.log('匿名函数在赋值时可能推断 name');
console.log('严格模式不影响 name 属性');
console.log('10.2 函数名 — 补充演示 1');
console.log('10.2 函数名 — 补充演示 2');`,
        browser: false
      },
      {
        dir: "10.3-参数",
        name: "10.3 参数",
        code: `/** 10.3 参数、arguments 与 length */
function logArgs(a, b, c) {
  console.log('  形参 length:', logArgs.length);
  console.log('  arguments:', [...arguments]);
  return a + b + (c ?? 0);
}
console.log('=== 参数机制 ===');
console.log('logArgs(1,2):', logArgs(1, 2));
console.log('logArgs(1,2,3):', logArgs(1, 2, 3));
function restOnly(x, ...rest) {
  console.log('  rest:', rest);
  return x + rest.reduce((s, n) => s + n, 0);
}
console.log('restOnly:', restOnly(10, 1, 2, 3));
console.log('箭头函数无 arguments 对象');
const arrow = (...a) => a;
console.log('箭头 rest:', arrow(1, 2));
console.log('参数按值传递（原始）/ 按共享引用（对象）');
function check(a, b = a) { return b; }
console.log('默认参数可引用前面形参:', check(5));
console.log('多余实参不会报错，缺少为 undefined');
console.log('严格模式下 arguments 与形参不同步');
console.log('10.3 参数 — 补充演示 1');
console.log('10.3 参数 — 补充演示 2');
console.log('10.3 参数 — 补充演示 3');`,
        browser: false
      },
      {
        dir: "10.4-无重载",
        name: "10.4 无重载",
        code: `/** 10.4 JavaScript 无函数重载 */
function createUser(name, age, role) {
  if (arguments.length === 1 && typeof name === 'object') {
    return { ...name, role: name.role ?? 'user' };
  }
  return { name, age, role: role ?? 'user' };
}
console.log('=== 模拟重载 ===');
console.log('对象形式:', createUser({ name: 'A', age: 20 }));
console.log('多参形式:', createUser('B', 25, 'admin'));
function format(input) {
  if (typeof input === 'number') return input.toFixed(2);
  if (typeof input === 'string') return input.trim();
  if (Array.isArray(input)) return input.join(', ');
  return String(input);
}
console.log('format number:', format(3.1415));
console.log('format string:', format('  hi  '));
console.log('format array:', format([1, 2, 3]));
console.log('JS 仅按函数名识别，后定义覆盖前定义');
console.log('用可选参数、默认参数、对象配置模式替代');
console.log('TypeScript 在编译期提供重载类型检查');
console.log('判断 arguments.length 或 typeof 分发逻辑');
console.log('10.4 无重载 — 补充演示 1');
console.log('10.4 无重载 — 补充演示 2');`,
        browser: false
      },
      {
        dir: "10.5-默认参数",
        name: "10.5 默认参数",
        code: `/** 10.5 默认参数与暂时性死区 */
function greet(name = '访客', greeting = \`你好, \${name}\`) {
  return greeting;
}
console.log('=== 默认参数 ===');
console.log(greet());
console.log(greet('小明'));
console.log(greet('小红', '欢迎'));
function rect(w = 10, h = w) {
  return w * h;
}
console.log('默认引用前参 rect():', rect());
console.log('rect(5):', rect(5));
function withFunc(x, formatter = (v) => v.toUpperCase()) {
  return formatter(x);
}
console.log('默认函数:', withFunc('hello'));
function required(name, opts = {}) {
  const { debug = false, timeout = 3000 } = opts;
  return { name, debug, timeout };
}
console.log('解构默认:', required('api'));
console.log('undefined 触发默认，null 不会');
console.log('默认参数作用域为独立作用域（TDZ）');
console.log('默认参数在每次调用时求值');`,
        browser: false
      },
      {
        dir: "10.6-扩展收集",
        name: "10.6 扩展收集",
        code: `/** 10.6 扩展运算符与 rest 参数 */
const nums = [1, 2, 3];
console.log('=== 扩展 ===');
console.log('Math.max(...nums):', Math.max(...nums));
const copy = [...nums];
const merged = [0, ...nums, 4];
console.log('合并:', merged);
console.log('副本 !== 原:', copy !== nums);
const obj = { a: 1, b: 2 };
const ext = { ...obj, b: 3, c: 4 };
console.log('对象展开:', ext);
function tag(tagName, ...children) {
  return { tag: tagName, children };
}
console.log('rest 收集:', tag('div', 'a', 'b'));
function partial(fn, ...fixed) {
  return (...rest) => fn(...fixed, ...rest);
}
const add = (a, b, c) => a + b + c;
console.log('偏函数:', partial(add, 1)(2, 3));
console.log('浅拷贝：嵌套对象仍共享引用');
console.log('迭代器对象可展开: [...new Set([1,2])]');
console.log('rest 必须是最后一个形参');
console.log('扩展可用于函数调用、数组、对象字面量');
console.log('10.6 扩展收集 — 补充演示 1');`,
        browser: false
      },
      {
        dir: "10.7-声明与表达式",
        name: "10.7 声明与表达式",
        code: `/** 10.7 函数声明 vs 函数表达式 */
console.log('=== 提升 ===');
console.log('声明可提前调用:', hoisted());
function hoisted() { return '函数声明提升'; }
const notHoisted = function () { return '表达式不提升'; };
console.log('表达式调用:', notHoisted());
if (false) {
  function inBlock() {}
}
console.log('块内 function 声明行为因模式而异');
const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};
console.log('命名表达式递归:', factorial(5));
const obj = {
  method: function () { return this; },
  arrow: () => this,
};
console.log('方法简写:', obj.method() === obj);
console.log('条件赋值常用表达式');
console.log('声明整体提升，表达式仅变量名提升');
console.log('严格模式下块级 function 声明为块作用域');
console.log('choose: 顶层用声明，回调用表达式/箭头');
console.log('10.7 声明与表达式 — 补充演示 1');
console.log('10.7 声明与表达式 — 补充演示 2');`,
        browser: false
      },
      {
        dir: "10.8-函数作为值",
        name: "10.8 函数作为值",
        code: `/** 10.8 函数是一等公民 */
function applyOp(a, b, op) {
  return op(a, b);
}
console.log('=== 高阶函数 ===');
console.log('applyOp +:', applyOp(3, 4, (x, y) => x + y));
console.log('applyOp *:', applyOp(3, 4, (x, y) => x * y));
const ops = { add: (a, b) => a + b, sub: (a, b) => a - b };
console.log('对象存函数:', ops.add(10, 3));
function makeMultiplier(factor) {
  return (n) => n * factor;
}
const triple = makeMultiplier(3);
console.log('工厂返回函数:', triple(5));
[1, 2, 3].map((n) => n * 2).forEach((v) => console.log('  map→', v));
function once(fn) {
  let called = false;
  return (...args) => {
    if (!called) { called = true; return fn(...args); }
  };
}
const init = once(() => console.log('  只执行一次'));
init(); init();
console.log('可赋值、传参、返回、存数据结构');
console.log('回调、事件处理器、策略模式基础');`,
        browser: false
      },
      {
        dir: "10.9-函数内部",
        name: "10.9 函数内部",
        code: `/** 10.9 caller、arguments、callee（了解）与严格模式 */
function inner() {
  'use strict';
  console.log('  严格模式 inner');
  console.log('  arguments:', [...arguments]);
  return arguments.length;
}
console.log('=== 函数内部 ===');
console.log('inner(1,2,3) length:', inner(1, 2, 3));
function outer() {
  return inner(10, 20);
}
console.log('outer 调用 inner:', outer());
console.log('严格模式禁用 arguments.callee / caller');
console.log('非严格下 arguments 与形参同步（已不推荐依赖）');
function named() {
  console.log('  函数 name 用于调试:', named.name);
}
named();
console.log('new.target 检测是否 new 调用');
function Construct() {
  console.log('  new.target:', new.target?.name ?? '非 new');
}
Construct();
new Construct();
console.log('推荐 rest 替代 arguments');
console.log('函数属性: length、name、prototype');`,
        browser: false
      },
      {
        dir: "10.10-属性方法",
        name: "10.10 属性与方法",
        code: `/** 10.10 对象方法、this 与 bind/call/apply */
const calculator = {
  value: 0,
  add(n) { this.value += n; return this; },
  sub(n) { this.value -= n; return this; },
  getVal() { return this.value; },
};
console.log('=== 方法链 ===');
console.log('结果:', calculator.add(10).sub(3).getVal());
function introduce(greeting, punct) {
  return \`\${greeting}, 我是\${this.name}\${punct}\`;
}
const person = { name: 'Alice' };
console.log('call:', introduce.call(person, '你好', '!'));
console.log('apply:', introduce.apply(person, ['Hi', '.']));
const bound = introduce.bind(person, 'Hey');
console.log('bind 预设参数:', bound('?'));
const loose = calculator.add;
console.log('独立调用 this 丢失（严格 undefined）');
console.log('箭头函数方法内勿依赖动态 this');
console.log('DOM 事件 handler 常用 bind 固定 this');
console.log('方法即属性值为函数');
console.log('10.10 属性与方法 — 补充演示 1');
console.log('10.10 属性与方法 — 补充演示 2');
console.log('10.10 属性与方法 — 补充演示 3');`,
        browser: false
      },
      {
        dir: "10.12-递归",
        name: "10.12 递归",
        code: `/** 10.12 递归与基准条件 */
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log('=== 递归 ===');
console.log('5! =', factorial(5));
function walk(node, depth = 0) {
  console.log('  '.repeat(depth) + node.name);
  (node.children || []).forEach((c) => walk(c, depth + 1));
}
const tree = { name: 'root', children: [
  { name: 'a', children: [{ name: 'a1' }] },
  { name: 'b' },
]};
walk(tree);
function fib(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
  return memo[n];
}
console.log('fib(10) 记忆化:', fib(10));
console.log('必须有终止条件，否则栈溢出');
console.log('尾递归优化依赖引擎，不可依赖');
console.log('DFS/BFS 许多场景可用迭代替代');`,
        browser: false
      },
      {
        dir: "10.13-尾调用",
        name: "10.13 尾调用优化",
        code: `/** 10.13 尾位置调用与 PTCO */
function sumArray(arr, acc = 0) {
  if (arr.length === 0) return acc;
  const [head, ...tail] = arr;
  return sumArray(tail, acc + head);
}
console.log('=== 尾调用形式 ===');
console.log('sumArray [1..5]:', sumArray([1, 2, 3, 4, 5]));
function factorial(n, acc = 1) {
  if (n <= 1) return acc;
  return factorial(n - 1, acc * n);
}
console.log('尾递归阶乘 6!:', factorial(6));
function notTail(n) {
  if (n <= 0) return 0;
  return 1 + notTail(n - 1);
}
console.log('非尾调用 +1 在返回后:', notTail(3));
console.log('尾调用: 函数最后一步是调用另一函数');
console.log('ES6 规定 PTCO，但多数引擎未实现');
console.log('严格模式下才考虑尾调用优化');
console.log('实用: 深递归改循环或 trampoline');
console.log('相互尾递归 switch 可合并栈帧（理论）');
function trampoline(fn) {
  return (...args) => {
    let result = fn(...args);
    while (typeof result === 'function') result = result();
    return result;
  };
}
console.log('trampoline 模式可模拟尾调优化');`,
        browser: false
      },
      {
        dir: "10.14-闭包",
        name: "10.14 闭包",
        code: `/** 10.14 闭包与词法环境 */
function createCounter(start = 0) {
  let count = start;
  return {
    inc() { return ++count; },
    dec() { return --count; },
    get() { return count; },
  };
}
console.log('=== 闭包 ===');
const c = createCounter(10);
console.log('inc:', c.inc(), c.inc());
console.log('get:', c.get());
function multiplier(factor) {
  return (n) => n * factor;
}
console.log('double 7:', multiplier(2)(7));
for (var i = 0; i < 3; i++) {
  ((j) => setTimeout(() => console.log('  var+IIFE j=', j), 0))(i);
}
console.log('闭包: 内层函数引用外层变量');
console.log('用途: 模块模式、私有状态、工厂');
console.log('注意: 循环 + var 经典陷阱 → let 或 IIFE');
console.log('闭包持有引用可能导致内存泄漏');
console.log('调试: 闭包变量在 DevTools Scope 可见');`,
        browser: false
      },
      {
        dir: "10.15-IIFE",
        name: "10.15 IIFE",
        code: `/** 10.15 立即调用的函数表达式 */
(function () {
  const secret = '模块内私有';
  console.log('=== IIFE ===');
  console.log('IIFE 内:', secret);
})();
const result = (function (a, b) {
  return a + b;
})(3, 4);
console.log('带参数 IIFE 结果:', result);
const module = (function () {
  let privateVar = 0;
  return {
    get: () => privateVar,
    set: (v) => { privateVar = v; },
  };
})();
module.set(42);
console.log('模块模式 get:', module.get());
(() => console.log('箭头 IIFE'))();
(function globalInject() {
  globalThis.myLib = { version: '1.0' };
})();
console.log('挂全局:', globalThis.myLib?.version);
console.log('避免污染全局作用域');
console.log('UMD 打包常用 IIFE 包装');
console.log('现代项目优先 ES Module');
console.log('async IIFE: (async () => {})()');`,
        browser: false
      },
      {
        dir: "10.16-私有变量",
        name: "10.16 私有变量",
        code: `/** 10.16 私有变量：WeakMap / 闭包 / # 字段 */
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
console.log('不要依赖 _ 前缀约定为真正私有');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch11-期约与异步",
    title: "第 11 章 期约与异步模式",
    sections: [
      {
        dir: "11.1-异步编程",
        name: "11.1 异步编程",
        code: `/** 11.1 同步 vs 异步与事件循环 */
console.log('=== 异步基础 ===');
console.log('1 开始');
setTimeout(() => console.log('4 宏任务 setTimeout'), 0);
Promise.resolve().then(() => console.log('3 微任务 Promise'));
console.log('2 同步结束');
function asyncStyle(cb) {
  setTimeout(() => cb(null, '完成'), 10);
}
asyncStyle((err, data) => {
  if (!err) console.log('回调结果:', data);
});
console.log('\\n事件循环: 同步 → 微任务 → 宏任务');
console.log('历史: 回调 → Promise → async/await');
console.log('回调地狱: 嵌套过深，错误处理困难');
console.log('异步不会阻塞主线程，适合 I/O');
console.log('Node 与浏览器均有任务队列模型');
console.log('requestAnimationFrame 属于渲染相关回调');
console.log('queueMicrotask 显式加入微任务队列');
queueMicrotask(() => console.log('5 queueMicrotask'));
console.log('理解顺序是编写 async 代码的基础');
console.log('11.1 异步编程 — 补充演示 1');
console.log('11.1 异步编程 — 补充演示 2');
console.log('11.1 异步编程 — 补充演示 3');
console.log('11.1 异步编程 — 补充演示 4');`,
        browser: false
      },
      {
        dir: "11.2-Promise",
        name: "11.2 Promise",
        code: `/** 11.2 Promise 状态与链式调用 */
const pending = new Promise((resolve) => {
  setTimeout(() => resolve('异步成功'), 20);
});
console.log('=== Promise ===');
pending.then((v) => console.log('then:', v));
Promise.resolve(42)
  .then((v) => v * 2)
  .then((v) => console.log('链式 *2:', v));
Promise.reject(new Error('失败'))
  .catch((e) => console.log('catch:', e.message));
console.log('\\n静态方法:');
console.log('Promise.all 并行');
Promise.all([Promise.resolve(1), Promise.resolve(2)])
  .then((arr) => console.log('  all:', arr));
console.log('Promise.race 竞速');
Promise.race([
  new Promise((r) => setTimeout(() => r('慢'), 50)),
  Promise.resolve('快'),
]).then((v) => console.log('  race:', v));
console.log('状态: pending → fulfilled / rejected');
console.log('then 返回新 Promise，可链式组合');
console.log('finally 无论成败都执行');
console.log('避免在 executor 中抛错未捕获');
console.log('11.2 Promise — 补充演示 1');`,
        browser: false
      },
      {
        dir: "11.3-async-await",
        name: "11.3 async/await",
        code: `/** 11.3 async 函数与 await 语法糖 */
function delay(ms, val) {
  return new Promise((r) => setTimeout(() => r(val), ms));
}
async function fetchUser(id) {
  await delay(10, { id, name: 'User' + id });
  return { id, name: 'User' + id };
}
console.log('=== async/await ===');
async function main() {
  console.log('开始 main');
  const u1 = await fetchUser(1);
  console.log('用户1:', u1.name);
  const [a, b] = await Promise.all([fetchUser(2), fetchUser(3)]);
  console.log('并行:', a.name, b.name);
  return 'done';
}
main().then((v) => console.log('main 返回:', v));
async function mayFail() {
  try {
    await Promise.reject(new Error('业务错误'));
  } catch (e) {
    console.log('try/catch:', e.message);
  }
}
mayFail();
console.log('\\nasync 函数总是返回 Promise');
console.log('await 暂停 async 函数，不阻塞线程');
console.log('顶层 await 需 ES Module 环境');
console.log('for-await-of 消费异步可迭代对象');
console.log('比裸 Promise 链更接近同步写法');`,
        browser: false
      }
    ]
  },
  {
    dir: "ch12-BOM",
    title: "第 12 章 BOM",
    sections: [
      {
        dir: "12.1-window对象",
        name: "12.1 window 对象",
        code: `/** 12.1 window 全局对象与对话框 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
  console.log(msg);
};
log('=== window ===');
log('globalThis === window: ' + (globalThis === window));
log('innerWidth x innerHeight: ' + window.innerWidth + ' x ' + window.innerHeight);
log('location.href 片段: ' + location.href.slice(0, 60) + '...');
log('open 新窗口需用户手势，此处仅说明 API');
log('moveTo/resizeTo 多数浏览器限制');
const timerId = window.setTimeout(() => log('setTimeout 100ms'), 100);
log('setTimeout id: ' + timerId);
window.clearTimeout(timerId);
log('已 clearTimeout');
log('requestAnimationFrame 用于动画帧');
log('window 对象同时是全局 this（非严格）');
log('子框架有独立 window，注意跨域');
console.log('12.1 window 对象 — 补充演示 1');
console.log('12.1 window 对象 — 补充演示 2');
console.log('12.1 window 对象 — 补充演示 3');
console.log('12.1 window 对象 — 补充演示 4');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "12.2-location",
        name: "12.2 location 对象",
        code: `/** 12.2 location URL 解析与导航 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const loc = window.location;
log('=== location ===');
log('href: ' + loc.href);
log('protocol: ' + loc.protocol);
log('host: ' + loc.host);
log('pathname: ' + loc.pathname);
log('search: ' + (loc.search || '(空)'));
log('hash: ' + (loc.hash || '(空)'));
const params = new URLSearchParams(loc.search);
log('URLSearchParams 示例键数: ' + [...params.keys()].length);
log('assign/replace/reload 会导航（演示不调用）');
log('hash 变化不刷新页面 → 前端路由');
log('origin: ' + loc.origin);
log('解析 URL 推荐 URL / URLSearchParams API');
log('loc.href 读写均可改变当前页地址');
console.log('12.2 location 对象 — 补充演示 1');
console.log('12.2 location 对象 — 补充演示 2');
console.log('12.2 location 对象 — 补充演示 3');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "12.3-navigator",
        name: "12.3 navigator 对象",
        code: `/** 12.3 navigator 客户端信息 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const nav = navigator;
log('=== navigator ===');
log('userAgent: ' + nav.userAgent.slice(0, 80) + '...');
log('language: ' + nav.language);
log('languages: ' + [...(nav.languages || [])].join(', '));
log('onLine: ' + nav.onLine);
log('cookieEnabled: ' + nav.cookieEnabled);
log('platform: ' + (nav.platform || nav.userAgentData?.platform || 'N/A'));
if (nav.clipboard) log('clipboard API 可用');
else log('clipboard API 不可用');
log('geolocation 需 HTTPS 与用户授权');
log('serviceWorker 在 nav.serviceWorker');
log('现代检测优先能力而非 UA 字符串');
log('navigator.userAgentData 逐步替代 UA');
console.log('12.3 navigator 对象 — 补充演示 1');
console.log('12.3 navigator 对象 — 补充演示 2');
console.log('12.3 navigator 对象 — 补充演示 3');
console.log('12.3 navigator 对象 — 补充演示 4');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "12.4-screen",
        name: "12.4 screen 对象",
        code: `/** 12.4 screen 屏幕与显示信息 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const scr = window.screen;
log('=== screen ===');
log('width x height: ' + scr.width + ' x ' + scr.height);
log('availWidth x availHeight: ' + scr.availWidth + ' x ' + scr.availHeight);
log('colorDepth: ' + scr.colorDepth);
log('pixelDepth: ' + scr.pixelDepth);
log('orientation.type: ' + (scr.orientation?.type ?? '未知'));
log('devicePixelRatio: ' + window.devicePixelRatio);
log('inner vs screen:  viewport 小于物理屏');
log('matchMedia 响应式更可靠');
const mq = window.matchMedia('(max-width: 768px)');
log('matchMedia mobile: ' + mq.matches);
log('Screen API 只读，不能改系统分辨率');
log('多屏 window.screenLeft/Top 窗口位置');
log('设计移动优先，用 CSS 媒体查询为主');
console.log('12.4 screen 对象 — 补充演示 1');
console.log('12.4 screen 对象 — 补充演示 2');
console.log('12.4 screen 对象 — 补充演示 3');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "12.5-history",
        name: "12.5 history 对象",
        code: `/** 12.5 history 会话历史与 SPA 路由 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const hist = window.history;
log('=== history ===');
log('length: ' + hist.length);
log('state: ' + JSON.stringify(hist.state));
log('pushState 不刷新页面（演示）');
history.pushState({ page: 'demo' }, '', '#demo-page');
log('push 后 hash: ' + location.hash);
log('state 读取: ' + JSON.stringify(history.state));
window.addEventListener('popstate', (e) => {
  log('popstate: ' + JSON.stringify(e.state));
});
log('replaceState 替换当前条目');
history.replaceState({ page: 'replaced' }, '', '#replaced');
log('go/back/forward 按会话步进');
log('scrollRestoration: ' + hist.scrollRestoration);
log('SPA 框架基于 history + 动态渲染');
log('hash 路由用 location.hash 更简单');
log('同域限制: pushState URL 须同源');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch13-客户端检测",
    title: "第 13 章 客户端检测",
    sections: [
      {
        dir: "13.1-能力检测",
        name: "13.1 能力检测",
        code: `/** 13.1 特性检测优于浏览器嗅探 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
function hasFeature(test) {
  try { return test(); } catch { return false; }
}
log('=== 能力检测 ===');
log('localStorage: ' + hasFeature(() => 'localStorage' in window && !!localStorage));
log('fetch: ' + hasFeature(() => typeof fetch === 'function'));
log('IntersectionObserver: ' + ('IntersectionObserver' in window));
log('Promise: ' + (typeof Promise === 'function'));
log('optional chaining 语法需编译或新引擎');
const canvas = document.createElement('canvas');
log('canvas 2d: ' + !!canvas.getContext?.('2d'));
log('原则: if (obj.method) 再用，并提供降级');
log('Modernizr 等库可批量检测');
log('检测实现而非浏览器名字');
log('UA 不可靠，能力检测可维护');
console.log('13.1 能力检测 — 补充演示 1');
console.log('13.1 能力检测 — 补充演示 2');
console.log('13.1 能力检测 — 补充演示 3');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "13.2-用户代理",
        name: "13.2 用户代理检测",
        code: `/** 13.2 userAgent 与 Client Hints */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
const ua = navigator.userAgent;
log('=== UA 字符串 ===');
log('长度: ' + ua.length);
log('含 Chrome: ' + /Chrome/i.test(ua));
log('含 Mobile: ' + /Mobile/i.test(ua));
log('含 Edg: ' + /Edg/i.test(ua));
if (navigator.userAgentData) {
  log('userAgentData.brands: ' + JSON.stringify(navigator.userAgentData.brands));
}
log('\\n问题: UA 可伪造、版本滞后');
log('Chrome 逐步冻结 UA 细节');
log('推荐 Client Hints: Sec-CH-UA-*');
log('仅在无法能力检测时考虑 UA');
log('服务器端 UA 解析同样脆弱');
log('渐进增强 + 特性检测是正道');
log('documentMode 等 IE 检测已过时');
console.log('13.2 用户代理检测 — 补充演示 1');
console.log('13.2 用户代理检测 — 补充演示 2');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "13.3-软件与硬件",
        name: "13.3 软件与硬件检测",
        code: `/** 13.3 软硬件信息与隐私限制 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
log('=== 软硬件 ===');
log('hardwareConcurrency: ' + navigator.hardwareConcurrency);
log('deviceMemory: ' + (navigator.deviceMemory ?? '不可用'));
log('maxTouchPoints: ' + navigator.maxTouchPoints);
log('connection: ' + (navigator.connection?.effectiveType ?? '不可用'));
if (navigator.getBattery) {
  navigator.getBattery().then((b) => {
    log('电池 charging: ' + b.charging + ' level: ' + b.level);
  });
} else log('getBattery 不可用');
log('permissions API 查询相机/麦克风');
log('隐私: 指纹信息受限制越来越多');
log('不应依赖精确硬件做核心逻辑');
log('适配: 减动画、降分辨率、懒加载');
log('matchMedia(prefers-reduced-motion) 等');
console.log('13.3 软件与硬件检测 — 补充演示 1');
console.log('13.3 软件与硬件检测 — 补充演示 2');
console.log('13.3 软件与硬件检测 — 补充演示 3');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch14-DOM",
    title: "第 14 章 DOM",
    sections: [
      {
        dir: "14.1-DOM节点",
        name: "14.1 DOM 节点",
        code: `/** 14.1 节点类型与节点树 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
log('=== 节点类型 ===');
log('Node.ELEMENT_NODE = ' + Node.ELEMENT_NODE);
log('Node.TEXT_NODE = ' + Node.TEXT_NODE);
log('Node.DOCUMENT_NODE = ' + Node.DOCUMENT_NODE);
log('document.nodeName: ' + document.nodeName);
log('document.documentElement: ' + document.documentElement.tagName);
log('body nodeType: ' + document.body.nodeType);
log('body childNodes 数: ' + document.body.childNodes.length);
log('body children 数: ' + document.body.children.length);
const text = document.createTextNode('文本节点');
log('createTextNode nodeValue: ' + text.nodeValue);
log('childNodes 含文本，children 仅元素');
log('nodeType/nodeName/nodeValue 三要素');
log('Element 继承 Node，额外 tagName/attributes');
log('DocumentFragment 批量插入优化性能');
console.log('14.1 DOM 节点 — 补充演示 1');
console.log('14.1 DOM 节点 — 补充演示 2');
console.log('14.1 DOM 节点 — 补充演示 3');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "14.2-Node操作",
        name: "14.2 Node 操作",
        code: `/** 14.2 节点关系与 DOM 操作 */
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
log('\\n=== 修改 ===');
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
log('cloneNode(true) 深拷贝子树');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "14.3-DOMContentLoaded",
        name: "14.3 DOMContentLoaded",
        code: `/** 14.3 DOM 就绪与 load 事件 */
const output = document.getElementById('output');
const log = (msg) => {
  const p = document.createElement('p');
  p.textContent = msg;
  output.appendChild(p);
};
log('=== 文档加载 ===');
log('当前 readyState: ' + document.readyState);
log('DOMContentLoaded: HTML 解析完，外部资源可能未就绪');
log('load: 所有资源（img/css）加载完成');
document.addEventListener('DOMContentLoaded', () => {
  log('DOMContentLoaded 回调（若尚未触发）');
});
window.addEventListener('load', () => {
  log('window load 回调');
});
if (document.readyState === 'loading') {
  log('仍在 loading，监听 DOMContentLoaded');
} else {
  log('DOM 已就绪，脚本位于 body 末尾');
}
log('defer/module 脚本在 DOMContentLoaded 前执行');
log('async 脚本完成即执行，顺序不定');
log('推荐: 脚本放 body 末或 defer');
log('document.readystatechange 可监听状态变化');
log('interactive → complete 过渡');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>章节演示</title>
</head>
<body>
<div id="output"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  }
];
