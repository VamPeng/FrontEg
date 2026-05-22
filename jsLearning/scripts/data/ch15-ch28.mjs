/**
 * 《JavaScript高级程序设计》第4版 — 第15–28章示例元数据
 * 共 14 章、64 个小节
 * 生成: node scripts/data/_gen-ch15-ch28.mjs
 */
export const chapters = [
  {
    dir: "ch15-DOM扩展",
    title: "第15章 DOM扩展",
    sections: [
      {
        dir: "15.1-Selectors-API",
        name: "Selectors API",
        code: `/**
 * 15.1 Selectors API — querySelector / matches
 * 在浏览器中运行；Node 下用 JSDOM 或仅阅读逻辑
 */
const root = typeof document !== 'undefined' ? document : null;
if (!root) {
  console.log('Selectors API 需在浏览器环境演示');
  console.log('document.querySelector("#app")');
  console.log('element.matches(".active")');
} else {
  const app = document.querySelector('#app');
  const all = document.querySelectorAll('p');
  console.log('querySelector #app:', app?.id);
  console.log('querySelectorAll p 数量:', all.length);
  const el = document.createElement('div');
  el.className = 'box active';
  console.log('matches .active:', el.matches('.active'));
  console.log('closest body:', el.closest('body')?.tagName);
}`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "15.2-元素遍历",
        name: "元素遍历",
        code: `/**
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
}`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "15.3-HTML5",
        name: "HTML5",
        code: `/**
 * 15.3 HTML5 — classList / dataset / contenteditable
 */
const box = document.createElement('div');
box.id = 'demo-box';
box.dataset.userId = '42';
box.dataset.role = 'admin';
box.classList.add('card', 'highlight');
box.classList.toggle('hidden', false);
box.setAttribute('contenteditable', 'true');
box.textContent = '可编辑区域';
document.getElementById('app')?.appendChild(box);
console.log('classList:', [...box.classList]);
console.log('dataset:', { ...box.dataset });
console.log('contentEditable:', box.isContentEditable);
box.classList.remove('highlight');
console.log('移除 highlight 后:', box.className);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "15.4-专有扩展",
        name: "专有扩展 (brief)",
        code: `/**
 * 15.4 专有扩展 — 了解即可，现代项目优先标准 API
 * 如 children、innerText 等与 IE 时代的差异
 */
const info = {
  children: '仅元素子节点，不含文本节点',
  innerText: '渲染后可见文本，受 CSS 影响',
  textContent: '所有文本节点拼接，不受样式隐藏影响',
  contains: '节点是否包含另一节点',
};
console.log('专有/标准扩展对照:');
Object.entries(info).forEach(([k, v]) => console.log(' ', k + ':', v));
const el = { tagName: 'DIV', innerText: '可见', textContent: '全部文本' };
console.log('示例对象:', el);
console.log('建议: 新代码使用 Element API + classList + dataset');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch16-DOM2和DOM3",
    title: "第16章 DOM2和DOM3",
    sections: [
      {
        dir: "16.1-DOM演进",
        name: "DOM演进",
        code: `/**
 * 16.1 DOM 演进 — 节点类型与 Node 接口
 */
console.log('Node 常量:', {
  ELEMENT_NODE: 1,
  TEXT_NODE: 3,
  DOCUMENT_NODE: 9,
});
const doc = document;
const body = doc.body;
console.log('document.nodeType:', doc.nodeType);
console.log('body.nodeName:', body.nodeName);
console.log('body.childNodes 含文本节点数:', body.childNodes.length);
console.log('body.children 仅元素数:', body.children.length);
const text = doc.createTextNode('hello');
console.log('文本节点 nodeValue:', text.nodeValue);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "16.2-样式",
        name: "样式",
        code: `/**
 * 16.2 样式 — style / getComputedStyle / classList
 */
const box = document.createElement('div');
box.style.width = '120px';
box.style.height = '40px';
box.style.backgroundColor = 'steelblue';
box.style.color = '#fff';
box.style.padding = '8px';
box.textContent = '样式演示';
document.getElementById('app')?.appendChild(box);
const computed = getComputedStyle(box);
console.log('内联 width:', box.style.width);
console.log('计算后 width:', computed.width);
console.log('计算后 backgroundColor:', computed.backgroundColor);
box.classList.add('rounded');
console.log('offsetWidth:', box.offsetWidth, 'offsetHeight:', box.offsetHeight);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "16.3-遍历",
        name: "遍历",
        code: `/**
 * 16.3 遍历 — TreeWalker / NodeIterator
 */
const root = document.getElementById('app') || document.body;
const walker = document.createTreeWalker(
  root,
  NodeFilter.SHOW_ELEMENT,
  { acceptNode: (n) => (n.tagName === 'DIV' ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) }
);
let count = 0;
while (walker.nextNode()) {
  count++;
  console.log('TreeWalker 元素:', walker.currentNode.tagName, walker.currentNode.id || '');
}
console.log('DIV 数量:', count);
const iter = document.createNodeIterator(root, NodeFilter.SHOW_TEXT);
let texts = 0;
let node;
while ((node = iter.nextNode())) {
  if (node.textContent.trim()) texts++;
}
console.log('非空文本节点约:', texts);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "16.4-范围",
        name: "范围",
        code: `/**
 * 16.4 范围 — Range 选区与高亮
 */
const p = document.createElement('p');
p.textContent = 'JavaScript 高级程序设计 第4版';
document.getElementById('app')?.appendChild(p);
const range = document.createRange();
const textNode = p.firstChild;
range.setStart(textNode, 11);
range.setEnd(textNode, 15);
console.log('选中文本:', range.toString());
const sel = window.getSelection();
sel.removeAllRanges();
sel.addRange(range);
console.log('selection 范围:', sel.toString());
range.collapse(true);
console.log('折叠后 collapsed:', range.collapsed);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch17-事件",
    title: "第17章 事件",
    sections: [
      {
        dir: "17.1-事件流",
        name: "事件流",
        code: `/**
 * 17.1 事件流 — 捕获 → 目标 → 冒泡
 */
const app = document.getElementById('app');
const inner = document.createElement('button');
inner.textContent = '点我';
inner.id = 'btn';
app.appendChild(inner);
function log(phase) {
  return (e) => console.log(phase, 'target:', e.target.id, 'current:', e.currentTarget.id || e.currentTarget.tagName);
}
app.addEventListener('click', log('捕获-app'), true);
app.addEventListener('click', log('冒泡-app'));
inner.addEventListener('click', log('目标-btn'));
inner.click();
console.log('顺序: 捕获(app) → 目标(btn) → 冒泡(app)');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "17.2-事件处理程序",
        name: "事件处理程序",
        code: `/**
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
console.log('推荐: addEventListener + 事件委托处理动态列表');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "17.3-事件对象",
        name: "事件对象",
        code: `/**
 * 17.3 事件对象 — preventDefault / stopPropagation
 */
const link = document.createElement('a');
link.href = 'https://example.com';
link.textContent = '链接';
document.getElementById('app')?.appendChild(link);
link.addEventListener('click', (e) => {
  e.preventDefault();
  console.log('已阻止默认跳转');
  console.log('type:', e.type, 'bubbles:', e.bubbles);
  console.log('target:', e.target.tagName);
});
link.click();
const btn = document.createElement('button');
btn.textContent = '停止冒泡';
document.getElementById('app')?.appendChild(btn);
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  console.log('stopPropagation 已调用');
});`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "17.4-事件类型",
        name: "事件类型",
        code: `/**
 * 17.4 事件类型 — input / keyboard / focus
 */
const input = document.createElement('input');
input.type = 'text';
input.placeholder = '输入试试';
document.getElementById('app')?.appendChild(input);
input.addEventListener('input', (e) => {
  console.log('input 值:', e.target.value);
});
input.addEventListener('keydown', (e) => {
  console.log('keydown key:', e.key, 'code:', e.code);
});
input.addEventListener('focus', () => console.log('focus'));
input.addEventListener('blur', () => console.log('blur'));
input.value = 'hi';
input.dispatchEvent(new Event('input', { bubbles: true }));
input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
console.log('常见: click, input, change, submit, load, resize');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "17.5-内存与性能",
        name: "内存与性能",
        code: `/**
 * 17.5 内存与性能 — 事件委托、及时移除监听
 */
const handlers = new Map();
function on(el, type, fn) {
  el.addEventListener(type, fn);
  handlers.set(fn, { el, type, fn });
}
function off(fn) {
  const h = handlers.get(fn);
  if (h) {
    h.el.removeEventListener(h.type, h.fn);
    handlers.delete(fn);
    console.log('已移除监听');
  }
}
const root = document.getElementById('app');
const handler = () => console.log('点击');
on(root, 'click', handler);
root?.click();
off(handler);
console.log('技巧: 委托减少监听器数量; 页面卸载前 removeEventListener');
console.log('技巧: 防抖节流处理 scroll/resize/input');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "17.6-模拟事件",
        name: "模拟事件",
        code: `/**
 * 17.6 模拟事件 — MouseEvent / CustomEvent
 */
const btn = document.createElement('button');
btn.textContent = '模拟点击';
document.getElementById('app')?.appendChild(btn);
btn.addEventListener('click', () => console.log('按钮被点击'));
const simulated = new MouseEvent('click', {
  bubbles: true,
  cancelable: true,
  view: window,
});
btn.dispatchEvent(simulated);
document.addEventListener('app:ready', (e) => {
  console.log('CustomEvent detail:', e.detail);
});
document.dispatchEvent(new CustomEvent('app:ready', {
  detail: { version: 4, chapter: 17 },
}));
console.log('现代 UI 测试可用 dispatchEvent 触发交互');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch18-动画与Canvas",
    title: "第18章 动画与Canvas图形",
    sections: [
      {
        dir: "18.1-rAF",
        name: "requestAnimationFrame",
        code: `/**
 * 18.1 requestAnimationFrame — 与浏览器刷新同步
 */
let frame = 0;
let last = performance.now();
function loop(now) {
  frame++;
  const delta = now - last;
  last = now;
  if (frame <= 5) {
    console.log('帧', frame, '间隔 ms:', delta.toFixed(2));
    requestAnimationFrame(loop);
  } else {
    console.log('演示结束，共', frame, '帧');
  }
}
console.log('启动 rAF 循环（前 5 帧打印）');
if (typeof requestAnimationFrame === 'function') {
  requestAnimationFrame(loop);
} else {
  console.log('Node 环境无 rAF，浏览器中查看');
}`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "18.2-画布基础",
        name: "基本的画布功能",
        code: `/**
 * 18.2 画布基础 — 尺寸、坐标系
 */
const canvas = document.createElement('canvas');
canvas.width = 300;
canvas.height = 150;
document.getElementById('app')?.appendChild(canvas);
const ctx = canvas.getContext('2d');
console.log('canvas 像素尺寸:', canvas.width, 'x', canvas.height);
console.log('CSS 默认:', canvas.style.width || '(未设置)');
ctx.fillStyle = '#eee';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = '#333';
ctx.font = '14px sans-serif';
ctx.fillText('Canvas 2D', 10, 30);
console.log('getContext("2d"):', !!ctx);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "18.3-2D上下文",
        name: "2D绘图上下文",
        code: `/**
 * 18.3 2D 上下文 — 路径、描边、填充、变换
 */
const canvas = document.createElement('canvas');
canvas.width = 320;
canvas.height = 180;
document.getElementById('app')?.appendChild(canvas);
const ctx = canvas.getContext('2d');
ctx.fillStyle = 'coral';
ctx.fillRect(10, 10, 80, 50);
ctx.strokeStyle = 'steelblue';
ctx.lineWidth = 3;
ctx.strokeRect(100, 20, 90, 60);
ctx.beginPath();
ctx.arc(250, 60, 35, 0, Math.PI * 2);
ctx.fillStyle = 'gold';
ctx.fill();
ctx.stroke();
const data = [20, 45, 30, 60, 40];
data.forEach((h, i) => {
  ctx.fillStyle = 'teal';
  ctx.fillRect(20 + i * 35, 120 - h, 25, h);
});
console.log('已绘制矩形、圆、简易柱状图');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "18.4-WebGL概览",
        name: "WebGL概览",
        code: `/**
 * 18.4 WebGL 概览 — 获取上下文与能力检测
 */
const canvas = document.createElement('canvas');
document.getElementById('app')?.appendChild(canvas);
const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
if (!gl) {
  console.log('当前环境不支持 WebGL');
} else {
  console.log('WebGL 版本:', gl.getParameter(gl.VERSION));
  console.log('厂商:', gl.getParameter(gl.VENDOR));
  console.log('渲染器:', gl.getParameter(gl.RENDERER));
  const vs = gl.createShader(gl.VERTEX_SHADER);
  console.log('顶点着色器对象已创建:', !!vs);
}
console.log('WebGL 用于 3D/ GPU 加速；2D 日常用 Canvas 2D 即可');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch19-表单脚本",
    title: "第19章 表单脚本",
    sections: [
      {
        dir: "19.1-表单基础",
        name: "表单基础",
        code: `/**
 * 19.1 表单基础 — form 元素与 submit 事件
 */
const form = document.createElement('form');
form.innerHTML = '<input name="user" value="alice"><button type="submit">提交</button>';
document.getElementById('app')?.appendChild(form);
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('阻止默认提交');
  console.log('elements 数量:', form.elements.length);
  console.log('user 字段值:', form.elements.user.value);
});
form.requestSubmit();
console.log('form.method/action 可配置 HTTP 提交方式');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "19.2-文本框编程",
        name: "文本框编程",
        code: `/**
 * 19.2 文本框 — value / selection / 校验
 */
const input = document.createElement('input');
input.type = 'text';
input.value = 'hello@world';
document.getElementById('app')?.appendChild(input);
input.setSelectionRange(0, 5);
console.log('选中:', input.value.substring(input.selectionStart, input.selectionEnd));
const emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
console.log('邮箱格式合法?', emailRe.test('test@example.com'));
console.log('当前值合法?', emailRe.test(input.value));
input.addEventListener('input', () => {
  input.setCustomValidity(emailRe.test(input.value) ? '' : '邮箱格式不正确');
  console.log('checkValidity:', input.checkValidity(), input.validationMessage);
});
input.dispatchEvent(new Event('input'));`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "19.3-选择框编程",
        name: "选择框编程",
        code: `/**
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
console.log('多选模式:', select.multiple);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "19.4-表单序列化",
        name: "表单序列化",
        code: `/**
 * 19.4 表单序列化 — FormData / URLSearchParams
 */
const form = document.createElement('form');
form.innerHTML = '<input name="q" value="js"><input name="page" value="1">';
const fd = new FormData(form);
const params = new URLSearchParams(fd);
console.log('FormData 条目:');
for (const [k, v] of fd) console.log(' ', k, '=', v);
console.log('URL 编码:', params.toString());
const json = Object.fromEntries(fd);
console.log('JSON 对象:', json);
console.log('fetch 提交: fetch(url, { method:"POST", body: fd })');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "19.5-富文本编辑",
        name: "富文本编辑",
        code: `/**
 * 19.5 富文本 — contenteditable
 */
const editor = document.createElement('div');
editor.contentEditable = 'true';
editor.innerHTML = '<b>粗体</b> 与 <i>斜体</i>';
editor.style.border = '1px solid #ccc';
editor.style.padding = '8px';
document.getElementById('app')?.appendChild(editor);
console.log('isContentEditable:', editor.isContentEditable);
console.log('innerHTML:', editor.innerHTML);
console.log('innerText:', editor.innerText);
editor.focus();
console.log('可监听 input 事件同步到存储或 markdown 转换');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch20-JavaScript-API",
    title: "第20章 JavaScript API",
    sections: [
      {
        dir: "20.1-Atomics",
        name: "Atomics (brief)",
        code: `/**
 * 20.1 Atomics 与 SharedArrayBuffer — 多线程共享内存（简要）
 */
console.log('SharedArrayBuffer 需跨源隔离头(COOP/COEP)');
if (typeof SharedArrayBuffer === 'undefined') {
  console.log('当前环境无 SAB，仅了解 API');
} else {
  const sab = new SharedArrayBuffer(4);
  const ia = new Int32Array(sab);
  Atomics.store(ia, 0, 100);
  console.log('Atomics.load:', Atomics.load(ia, 0));
  Atomics.add(ia, 0, 5);
  console.log('Atomics.add 后:', Atomics.load(ia, 0));
}
console.log('典型场景: Worker 间高性能数值同步');`
      },
      {
        dir: "20.2-跨上下文消息",
        name: "跨上下文消息",
        code: `/**
 * 20.2 跨上下文消息 — postMessage / MessageChannel
 */
const channel = new MessageChannel();
channel.port1.onmessage = (e) => {
  console.log('port1 收到:', e.data);
  channel.port1.postMessage({ reply: 'pong' });
};
channel.port2.onmessage = (e) => console.log('port2 收到:', e.data);
channel.port2.postMessage({ hello: 'from main' });
window.addEventListener('message', (e) => {
  if (e.data?.type === 'demo') console.log('window message:', e.data);
});
window.postMessage({ type: 'demo', value: 1 }, '*');
console.log('iframe/worker 间用 postMessage + origin 校验');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "20.3-Encoding-API",
        name: "Encoding API",
        code: `/**
 * 20.3 Encoding API — TextEncoder / TextDecoder
 */
const encoder = new TextEncoder();
const bytes = encoder.encode('你好 JS');
console.log('UTF-8 字节长度:', bytes.length, '前4字节:', [...bytes.slice(0, 4)]);
const decoder = new TextDecoder('utf-8');
console.log('解码:', decoder.decode(bytes));
const latin1 = new TextDecoder('iso-8859-1');
console.log('iso-8859-1 示例字节 65 ->', latin1.decode(new Uint8Array([65])));
console.log('用于 Streams、Fetch body、二进制协议');`
      },
      {
        dir: "20.4-File与Blob",
        name: "File 与 Blob",
        code: `/**
 * 20.4 File 与 Blob — 二进制对象与 Object URL
 */
const blob = new Blob(['<p>Hello</p>'], { type: 'text/html' });
console.log('Blob size:', blob.size, 'type:', blob.type);
const url = URL.createObjectURL(blob);
console.log('Object URL:', url.slice(0, 40) + '...');
const file = new File(['line1\\nline2'], 'demo.txt', { type: 'text/plain' });
console.log('File name:', file.name, 'size:', file.size);
URL.revokeObjectURL(url);
console.log('FileReader: readAsText / readAsDataURL 用于上传预览');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "20.5-媒体元素",
        name: "媒体元素",
        code: `/**
 * 20.5 媒体元素 — audio / video 基础
 */
const video = document.createElement('video');
video.controls = true;
video.width = 320;
console.log('video 默认 paused:', video.paused);
console.log('readyState 初始:', video.readyState);
video.addEventListener('loadedmetadata', () => {
  console.log('duration:', video.duration);
});
console.log('常用: play(), pause(), currentTime, volume');
console.log('移动端注意 autoplay 策略与用户手势');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "20.6-原生拖放",
        name: "原生拖放",
        code: `/**
 * 20.6 原生拖放 — draggable / dataTransfer
 */
const src = document.createElement('div');
src.textContent = '拖我';
src.draggable = true;
src.id = 'drag-src';
const drop = document.createElement('div');
drop.textContent = '放到这里';
drop.style.minHeight = '60px';
drop.style.border = '2px dashed #999';
document.getElementById('app')?.append(drop, src);
src.addEventListener('dragstart', (e) => {
  e.dataTransfer.setData('text/plain', 'item-1');
  console.log('dragstart');
});
drop.addEventListener('dragover', (e) => e.preventDefault());
drop.addEventListener('drop', (e) => {
  e.preventDefault();
  console.log('drop data:', e.dataTransfer.getData('text/plain'));
});
console.log('设置 dropEffect / effectAllowed 控制视觉效果');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "20.7-Notifications",
        name: "Notifications",
        code: `/**
 * 20.7 Notifications — 权限与本地通知
 */
async function demoNotify() {
  if (!('Notification' in window)) {
    console.log('不支持 Notification');
    return;
  }
  const perm = await Notification.requestPermission();
  console.log('权限:', perm);
  if (perm === 'granted') {
    const n = new Notification('学习提醒', { body: '第20章 Notifications' });
    n.onclick = () => console.log('通知被点击');
  }
}
demoNotify().catch(console.error);
console.log('需 HTTPS; 用户可能拒绝权限');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "20.8-PageVisibility",
        name: "Page Visibility",
        code: `/**
 * 20.8 Page Visibility — 标签页可见性
 */
function logState() {
  console.log('hidden:', document.hidden);
  console.log('visibilityState:', document.visibilityState);
}
logState();
document.addEventListener('visibilitychange', () => {
  logState();
  if (document.hidden) console.log('可暂停视频/动画/轮询');
  else console.log('恢复播放与定时器');
});
console.log('用于节省电量与后台资源');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "20.9-Streams",
        name: "Streams (brief)",
        code: `/**
 * 20.9 Streams — ReadableStream 概念（简要）
 */
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue('chunk-1');
    controller.enqueue('chunk-2');
    controller.close();
  },
});
const reader = stream.getReader();
async function readAll() {
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    console.log('读到:', value);
  }
}
await readAll();
console.log('Response.body 是 ReadableStream，可 pipeThrough 转换');`
      },
      {
        dir: "20.10-Performance-timing",
        name: "Performance timing",
        code: `/**
 * 20.10 计时 API — performance.now / mark / measure
 */
const t0 = performance.now();
let sum = 0;
for (let i = 0; i < 1e6; i++) sum += i;
const t1 = performance.now();
console.log('循环耗时 ms:', (t1 - t0).toFixed(3), 'sum:', sum);
performance.mark('task-start');
performance.mark('task-end');
performance.measure('task', 'task-start', 'task-end');
const m = performance.getEntriesByName('task')[0];
console.log('measure duration:', m?.duration?.toFixed(3), 'ms');
console.log('Navigation Timing 可分析页面加载各阶段');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "20.11-Web-Components",
        name: "Web Components",
        code: `/**
 * 20.11 Web 组件 — Custom Elements + Shadow DOM
 */
class UserCard extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    const name = this.getAttribute('name') || '匿名';
    shadow.innerHTML = \`<style>:host{display:block;padding:8px;border:1px solid #ccc}</style><strong>\${name}</strong>\`;
    console.log('UserCard 已挂载:', name);
  }
}
if (!customElements.get('user-card')) {
  customElements.define('user-card', UserCard);
}
const card = document.createElement('user-card');
card.setAttribute('name', '红宝书');
document.getElementById('app')?.appendChild(card);
console.log('Shadow DOM 封装样式与 DOM 结构');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "20.12-Crypto",
        name: "Web Cryptography (brief)",
        code: `/**
 * 20.12 Web Cryptography — crypto.subtle 摘要（简要）
 */
async function digestDemo() {
  if (!globalThis.crypto?.subtle) {
    console.log('无 subtle 加密 API');
    return;
  }
  const data = new TextEncoder().encode('hello');
  const hash = await crypto.subtle.digest('SHA-256', data);
  const hex = [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
  console.log('SHA-256:', hex.slice(0, 32) + '...');
}
await digestDemo();
console.log('密钥生成/加解密需安全上下文(HTTPS)');`
      }
    ]
  },
  {
    dir: "ch21-错误处理与调试",
    title: "第21章 错误处理与调试",
    sections: [
      {
        dir: "21.1-浏览器错误报告",
        name: "浏览器错误报告",
        code: `/**
 * 21.1 浏览器错误报告 — window.onerror
 */
const logs = [];
window.addEventListener('error', (e) => {
  logs.push({ msg: e.message, file: e.filename, line: e.lineno });
  console.log('捕获 error:', e.message);
});
window.addEventListener('unhandledrejection', (e) => {
  logs.push({ type: 'rejection', reason: String(e.reason) });
  console.log('未处理的 rejection:', e.reason);
  e.preventDefault();
});
Promise.reject('async-fail');
console.log('生产环境可上报 logs 到监控平台');
setTimeout(() => console.log('日志条数:', logs.length), 50);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "21.2-错误处理",
        name: "错误处理",
        code: `/**
 * 21.2 错误处理 — try/catch / throw / 自定义 Error
 */
function parsePositiveInt(str) {
  const n = Number(str);
  if (Number.isNaN(n)) throw new TypeError('不是数字');
  if (n < 0) throw new RangeError('必须非负');
  return Math.floor(n);
}
const cases = ['42', 'x', '-1'];
for (const c of cases) {
  try {
    console.log('parse', c, '->', parsePositiveInt(c));
  } catch (e) {
    console.log('捕获', e.name + ':', e.message);
  } finally {
    console.log('  (finally 清理可选)');
  }
}`
      },
      {
        dir: "21.3-调试技术",
        name: "调试技术",
        code: `/**
 * 21.3 调试技术 — console 技巧与断言
 */
const user = { id: 1, name: 'Alice', roles: ['admin'] };
console.log('普通 log', user);
console.table([{ id: 1, score: 90 }, { id: 2, score: 85 }]);
console.time('work');
let s = 0;
for (let i = 0; i < 1e5; i++) s += i;
console.timeEnd('work');
console.assert(s > 0, 'sum 应大于 0');
function factorial(n) {
  console.log('factorial', n);
  return n <= 1 ? 1 : n * factorial(n - 1);
}
console.log('factorial(5)=', factorial(5));
console.log('DevTools: 断点、Watch、Call Stack、Network');`
      },
      {
        dir: "21.4-旧版IE错误",
        name: "旧版 IE 的常见错误",
        code: `/**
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
console.log('新项目可忽略 IE，关注 evergreen 浏览器');`
      }
    ]
  },
  {
    dir: "ch22-处理XML",
    title: "第22章 处理XML",
    sections: [
      {
        dir: "22.1-XML-DOM",
        name: "浏览器对 XML DOM 的支持",
        code: `/**
 * 22.1 XML DOM — DOMParser / XMLSerializer
 */
const xml = '<books><book id="1"><title>JS</title></book></books>';
const doc = new DOMParser().parseFromString(xml, 'application/xml');
const parseError = doc.querySelector('parsererror');
if (parseError) console.log('解析错误');
const book = doc.querySelector('book');
const title = doc.querySelector('title');
console.log('book id:', book?.getAttribute('id'));
console.log('title 文本:', title?.textContent);
const back = new XMLSerializer().serializeToString(doc);
console.log('序列化长度:', back.length);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "22.2-XPath",
        name: "浏览器对 XPath 的支持",
        code: `/**
 * 22.2 XPath — evaluate 查询 XML
 */
const xml = '<root><item id="a">1</item><item id="b">2</item></root>';
const doc = new DOMParser().parseFromString(xml, 'application/xml');
const result = doc.evaluate(
  '//item[@id="b"]',
  doc,
  null,
  XPathResult.FIRST_ORDERED_NODE_TYPE,
  null
);
const node = result.singleNodeValue;
console.log('XPath 命中:', node?.textContent);
const all = doc.evaluate('//item', doc, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
console.log('item 数量:', all.snapshotLength);`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "22.3-XSLT",
        name: "浏览器对 XSLT 的支持",
        code: `/**
 * 22.3 XSLT — XSLTProcessor 转换（了解）
 */
if (typeof XSLTProcessor === 'undefined') {
  console.log('环境无 XSLTProcessor');
} else {
  const xml = '<data><name>Test</name></data>';
  const xsl = '<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"><xsl:template match="/"><out><xsl:value-of select="data/name"/></out></xsl:template></xsl:stylesheet>';
  const xmlDoc = new DOMParser().parseFromString(xml, 'application/xml');
  const xslDoc = new DOMParser().parseFromString(xsl, 'application/xml');
  const proc = new XSLTProcessor();
  proc.importStylesheet(xslDoc);
  const frag = proc.transformToFragment(xmlDoc, document);
  console.log('转换结果文本:', frag?.textContent?.trim());
}
console.log('现代 Web 更多用 JSON API 而非 XSLT');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch23-JSON",
    title: "第23章 JSON",
    sections: [
      {
        dir: "23.1-语法",
        name: "语法",
        code: `/**
 * 23.1 JSON 语法 — 值类型与格式限制
 */
const valid = {
  string: 'hello',
  number: 42,
  bool: true,
  null: null,
  arr: [1, 2],
  obj: { a: 1 },
};
console.log('合法 JSON 值类型: string number boolean null array object');
const invalid = {
  fn: function () {},
  undef: undefined,
  date: new Date(),
  nan: NaN,
};
console.log('函数/undefined/Date/NaN 不能直接 JSON.stringify 为标准结构');
console.log('键名必须双引号; 无尾逗号');
console.log('示例对象:', JSON.stringify(valid));`
      },
      {
        dir: "23.2-解析与序列化",
        name: "解析与序列化",
        code: `/**
 * 23.2 JSON.parse / stringify — reviver / replacer
 */
const raw = '{"name":"Bob","created":"2024-01-15T00:00:00.000Z","score":90}';
const obj = JSON.parse(raw, (key, value) => {
  if (typeof value === 'string' && /^\\d{4}-\\d{2}-\\d{2}T/.test(value)) {
    return new Date(value);
  }
  return value;
});
console.log('created 类型:', obj.created instanceof Date ? 'Date' : typeof obj.created);
const out = JSON.stringify(obj, (key, value) => {
  if (key === 'score') return undefined;
  return value;
}, 2);
console.log('replacer 过滤 score:\\n', out);
try {
  JSON.parse('{ bad }');
} catch (e) {
  console.log('解析失败:', e.message);
}`
      }
    ]
  },
  {
    dir: "ch24-网络请求",
    title: "第24章 网络请求与远程资源",
    sections: [
      {
        dir: "24.1-XHR",
        name: "XMLHttpRequest",
        code: `/**
 * 24.1 XMLHttpRequest — 经典 Ajax
 */
function xhrGet(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.responseType = 'json';
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.response);
      else reject(new Error('HTTP ' + xhr.status));
    };
    xhr.onerror = () => reject(new Error('network'));
    xhr.send();
  });
}
console.log('XHR 步骤: open -> setRequestHeader -> send -> onreadystatechange/onload');
console.log('现代更推荐 Fetch，XHR 仍用于上传进度等场景');
if (typeof XMLHttpRequest !== 'undefined') {
  console.log('当前环境支持 XHR');
} else {
  console.log('Node 18+ 可用 undici 或 fetch 替代');
}`
      },
      {
        dir: "24.2-进度",
        name: "进度事件",
        code: `/**
 * 24.2 进度事件 — upload.onprogress / download
 */
const xhr = new XMLHttpRequest();
xhr.upload.onprogress = (e) => {
  if (e.lengthComputable) {
    const pct = ((e.loaded / e.total) * 100).toFixed(1);
    console.log('上传进度:', pct + '%');
  }
};
xhr.onprogress = (e) => {
  if (e.lengthComputable) {
    console.log('下载:', e.loaded, '/', e.total);
  }
};
console.log('lengthComputable 为 false 时无法算百分比');
console.log('大文件上传用 XHR + FormData 监控 upload 进度');
if (typeof XMLHttpRequest === 'undefined') console.log('浏览器中演示真实进度');`
      },
      {
        dir: "24.3-CORS说明",
        name: "CORS说明",
        code: `/**
 * 24.3 跨源资源共享 — 简单请求与预检
 */
const corsNotes = {
  simple: ['GET/POST/HEAD', '有限 Content-Type', '无自定义头触发预检'],
  preflight: 'OPTIONS 请求，服务器返回 Access-Control-Allow-*',
  credentials: '携带 Cookie 需 Allow-Credentials 且不能用 * 源',
};
console.log('简单请求:', corsNotes.simple.join('; '));
console.log('预检:', corsNotes.preflight);
console.log('凭证:', corsNotes.credentials);
console.log('服务端设置: Access-Control-Allow-Origin, Methods, Headers');
console.log('客户端 fetch credentials: "include" 时需注意同源策略');`
      },
      {
        dir: "24.5-Fetch",
        name: "Fetch API",
        code: `/**
 * 24.5 Fetch API — Request / Response / Headers
 */
async function demo() {
  const res = await fetch('https://httpbin.org/get?demo=1');
  console.log('status:', res.status, 'ok:', res.ok);
  console.log('Content-Type:', res.headers.get('content-type'));
  const data = await res.json();
  console.log('origin:', data.origin || data.url);
}
if (typeof fetch === 'function') {
  demo().catch((e) => console.log('fetch 失败(可能离线):', e.message));
} else {
  console.log('无 fetch API');
}
console.log('Fetch 返回 Promise; 仅网络错误 reject，4xx/5xx 需检查 ok');`
      },
      {
        dir: "24.7-WebSocket",
        name: "WebSocket (brief)",
        code: `/**
 * 24.7 WebSocket — 全双工通道（简要）
 */
if (typeof WebSocket === 'undefined') {
  console.log('无 WebSocket');
} else {
  console.log('连接: const ws = new WebSocket(url)');
  console.log('ws.onopen / onmessage / onclose / onerror');
  console.log('ws.send(JSON.stringify({ type: "chat", text: "hi" }))');
  console.log('适用: 聊天、实时行情、协作编辑');
  console.log('注意: wss:// 与心跳重连、鉴权');
}`
      },
      {
        dir: "24.8-安全说明",
        name: "安全说明",
        code: `/**
 * 24.8 安全 — XSS / CSRF 防护意识
 */
const security = [
  { risk: 'XSS', tip: '输出转义，避免 innerHTML 拼接用户输入，使用 CSP' },
  { risk: 'CSRF', tip: 'SameSite Cookie、CSRF Token、校验 Origin/Referer' },
  { risk: 'MITM', tip: 'HTTPS、HSTS' },
  { risk: '敏感数据', tip: '不在 URL 传密码，HttpOnly Cookie 存会话' },
];
security.forEach((s) => console.log(s.risk + ':', s.tip));
console.log('Fetch 默认不带第三方 Cookie，credentials 需显式配置');`
      }
    ]
  },
  {
    dir: "ch25-客户端存储",
    title: "第25章 客户端存储",
    sections: [
      {
        dir: "25.1-cookie",
        name: "cookie",
        code: `/**
 * 25.1 Cookie — 读写与属性
 */
function setCookie(name, value, days = 7) {
  const maxAge = days * 86400;
  document.cookie = \`\${name}=\${encodeURIComponent(value)}; max-age=\${maxAge}; path=/; SameSite=Lax\`;
}
function getCookie(name) {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}
setCookie('theme', 'dark');
console.log('theme cookie:', getCookie('theme'));
console.log('全部 cookie:', document.cookie);
console.log('属性: Expires/Max-Age, Path, Domain, Secure, HttpOnly(仅服务器), SameSite');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "25.2-WebStorage",
        name: "Web Storage",
        code: `/**
 * 25.2 Web Storage — localStorage / sessionStorage
 */
localStorage.setItem('prefs', JSON.stringify({ lang: 'zh', fontSize: 14 }));
const prefs = JSON.parse(localStorage.getItem('prefs') || '{}');
console.log('localStorage prefs:', prefs);
sessionStorage.setItem('tabId', String(Date.now()));
console.log('sessionStorage tabId:', sessionStorage.getItem('tabId'));
window.addEventListener('storage', (e) => {
  console.log('storage 事件:', e.key, e.oldValue, '->', e.newValue);
});
console.log('容量约 5MB; 同步 API; 勿存敏感令牌');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "25.3-IndexedDB",
        name: "IndexedDB (brief)",
        code: `/**
 * 25.3 IndexedDB — 结构化存储（简要）
 */
function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('learning-db', 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('notes')) {
        db.createObjectStore('notes', { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
const db = await openDb();
console.log('数据库名:', db.name, '版本:', db.version);
console.log('事务: db.transaction("notes","readwrite").objectStore("notes")');
db.close();
console.log('适合离线大量结构化数据; API 偏底层可封装 Dexie 等');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch26-模块",
    title: "第26章 模块",
    sections: [
      {
        dir: "26.1-模块模式",
        name: "理解模块模式",
        code: `/**
 * 26.1 模块模式 — IIFE + 私有变量
 */
const CounterModule = (function () {
  let count = 0;
  return {
    increment() { count++; return count; },
    getCount() { return count; },
  };
})();
console.log('increment:', CounterModule.increment());
console.log('increment:', CounterModule.increment());
console.log('getCount:', CounterModule.getCount());
console.log('无法直接访问 count，避免全局污染');
console.log('局限: 难以静态分析、无标准依赖管理');`
      },
      {
        dir: "26.2-凑合的模块系统",
        name: "凑合的模块系统",
        code: `/**
 * 26.2 手工模块 — 命名空间对象
 */
const MyApp = MyApp || {};
MyApp.utils = {
  formatDate(d) {
    return d.toISOString().slice(0, 10);
  },
};
MyApp.api = {
  base: '/api',
  get(path) {
    console.log('GET', this.base + path);
    return Promise.resolve({ ok: true });
  },
};
console.log('日期:', MyApp.utils.formatDate(new Date()));
MyApp.api.get('/users').then((r) => console.log('响应:', r));
console.log('问题: 依赖顺序靠 script 标签，易命名冲突');`
      },
      {
        dir: "26.3-模块加载器",
        name: "ES6之前的模块加载器",
        code: `/**
 * 26.3 历史加载器 — AMD / CommonJS 概念
 */
const patterns = {
  CommonJS: 'module.exports / require() — Node 默认',
  AMD: 'define([deps], factory) — RequireJS 浏览器',
  UMD: '兼容多种环境的包装',
};
console.log('CommonJS 同步加载，适合服务端');
console.log('AMD 异步，适合浏览器按需加载');
Object.entries(patterns).forEach(([k, v]) => console.log(k + ':', v));
console.log('现代统一为 ES Module (import/export)');`
      },
      {
        dir: "26.4-ES6模块",
        name: "使用 ES6 模块",
        code: `/**
 * 26.4 ES6 模块 — 本节目录拆分为多文件:
 *   math.js      — export function add/mul
 *   constants.js — export const PI
 *   demo.js      — import 并调用（入口，由 run-demo 或浏览器加载）
 *
 * 下方为 demo.js 逻辑示意（实际以 section 文件夹内文件为准）
 */
// import { add, mul } from './math.js';
// import { PI } from './constants.js';
console.log('ES Module 特点: 静态 import，编译期确定依赖');
console.log('export / export default；import * as ns from "./m.js"');
console.log('动态: const m = await import("./lazy.js")');
console.log('请在本节目录查看 math.js、constants.js、demo.js 拆分示例');`,
        moduleFiles: {
          "math.js": "/** 数学工具 */\nexport function add(a, b) {\n  return a + b;\n}\nexport function mul(a, b) {\n  return a * b;\n}\n",
          "constants.js": "/** 常量 */\nexport const PI = 3.141592653589793;\n",
          "01-模块入口.js": "/**\n * 26.4 ES6 模块 — 入口文件（仅演示 import 用法）\n */\nimport { add, mul } from './math.js';\nimport { PI } from './constants.js';\n\nconsole.log('add(2,3):', add(2, 3));\nconsole.log('mul(4,5):', mul(4, 5));\nconsole.log('PI:', PI);\n"
        }
      }
    ]
  },
  {
    dir: "ch27-工作者线程",
    title: "第27章 工作者线程",
    sections: [
      {
        dir: "27.1-工作者线程简介",
        name: "工作者线程简介",
        code: `/**
 * 27.1 Worker 简介 — 主线程与 Worker 分工
 */
console.log('主线程负责 DOM 与 UI');
console.log('Worker 在独立线程运行脚本，无 DOM 访问');
console.log('通信: postMessage / onmessage');
console.log('类型: Dedicated / Shared / Service Worker');
if (typeof Worker !== 'undefined') {
  console.log('当前环境支持 Dedicated Worker');
} else {
  console.log('Node 可用 worker_threads 模块（不同 API）');
}`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "27.2-专用工作者线程",
        name: "专用工作者线程",
        code: `/**
 * 27.2 Dedicated Worker — 重计算不阻塞 UI
 */
const workerCode = \`
  self.onmessage = (e) => {
    const n = e.data;
    let sum = 0;
    for (let i = 0; i < n; i++) sum += i;
    self.postMessage({ sum });
  };
\`;
const blob = new Blob([workerCode], { type: 'application/javascript' });
const url = URL.createObjectURL(blob);
const worker = new Worker(url);
worker.onmessage = (e) => {
  console.log('Worker 返回 sum:', e.data.sum);
  worker.terminate();
  URL.revokeObjectURL(url);
};
worker.postMessage(1e7);
console.log('已发送 1e7 到 Worker，主线程继续运行');`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "27.3-共享工作者线程",
        name: "共享工作者线程",
        code: `/**
 * 27.3 SharedWorker — 多页面共享（支持度有限）
 */
if (typeof SharedWorker === 'undefined') {
  console.log('当前浏览器不支持 SharedWorker 或需单独文件');
  console.log('概念: 多个浏览上下文连接同一 worker.port');
  console.log('new SharedWorker("shared.js"); worker.port.postMessage()');
} else {
  console.log('SharedWorker 用于跨标签页状态同步');
  console.log('实际项目更常用 BroadcastChannel 或 Service Worker');
}`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      },
      {
        dir: "27.4-服务工作者线程",
        name: "服务工作者线程",
        code: `/**
 * 27.4 Service Worker — 离线缓存与 fetch 拦截
 */
if (!('serviceWorker' in navigator)) {
  console.log('不支持 Service Worker');
} else {
  console.log('注册: navigator.serviceWorker.register("/sw.js")');
  console.log('生命周期: installing -> waiting -> active');
  console.log('可监听 fetch 事件实现缓存优先策略');
  console.log('需 HTTPS (localhost 除外)');
  navigator.serviceWorker.getRegistrations?.().then((regs) => {
    console.log('当前注册数:', regs.length);
  });
}`,
        browser: true,
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Demo</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./demo.js"></script>
</body>
</html>`
      }
    ]
  },
  {
    dir: "ch28-最佳实践",
    title: "第28章 最佳实践",
    sections: [
      {
        dir: "28.1-可维护性",
        name: "可维护性",
        code: `/**
 * 28.1 可维护性 — 命名、解耦、单一职责
 */
/** 差: 全局变量堆叠 */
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
console.log('原则: 松散耦合、避免魔法数、有意义命名、适度注释');`
      },
      {
        dir: "28.2-性能",
        name: "性能",
        code: `/**
 * 28.2 性能 — 测量后再优化
 */
const items = Array.from({ length: 5000 }, (_, i) => ({ id: i, v: i % 100 }));
console.time('filter-map');
const top = items.filter((x) => x.v > 90).map((x) => x.id);
console.timeEnd('filter-map');
console.log('结果数量:', top.length);
const tips = [
  '减少 DOM 操作批量更新',
  '事件委托',
  '防抖节流 scroll/resize',
  '懒加载与代码分割 dynamic import',
  '避免长时间主线程任务，用 Worker',
];
tips.forEach((t, i) => console.log((i + 1) + '.', t));`
      },
      {
        dir: "28.3-部署",
        name: "部署",
        code: `/**
 * 28.3 部署 — 构建、压缩、缓存、监控
 */
const pipeline = [
  'Lint (ESLint) + Format (Prettier)',
  '单元测试 / E2E',
  '打包 (Vite/Webpack/Rollup) 树摇与 chunk 分割',
  '压缩 minify + gzip/brotli',
  '静态资源 CDN + 文件名 hash 缓存',
  '环境变量区分 dev/staging/prod',
  '上线后性能与错误监控',
];
pipeline.forEach((step, i) => console.log('步骤' + (i + 1) + ':', step));
console.log('package.json scripts: build, preview, deploy');
console.log('CI: push -> test -> build -> 部署到 Pages/OSS');`
      }
    ]
  }
];
