# 《JavaScript 高级程序设计》（第4版）学习大纲

> 作者：Matt Frisbie | 译者：李松峰 | 共 28 章 + 4 附录  
> 建议节奏：语言核心（1–11）→ 浏览器与 DOM（12–19）→ API 与网络（20–25）→ 现代特性（26–28）

---

## 全书结构速览

| 阶段 | 章节 | 核心能力 |
|------|------|----------|
| 入门与语言基础 | 1–4 | ECMAScript 生态、语法、作用域与内存 |
| 引用类型与 OOP | 5–11 | 内置类型、类、函数、异步 |
| 浏览器编程 | 12–19 | BOM、DOM、事件、Canvas、表单 |
| 工程与数据 | 20–25 | 现代 API、调试、JSON、网络、存储 |
| 模块化与最佳实践 | 26–28 | 模块、Worker、可维护性与性能 |

---

## 第 1 章 什么是 JavaScript

### 小节主题
1.1 简短的历史回顾 | 1.2 JavaScript 实现 | 1.3 JavaScript 版本 | 1.4 小结

### 学习主题
- JavaScript 与 ECMAScript、DOM、BOM 的关系
- 宿主环境（浏览器、Node.js 等）中的三层实现
- ES 版本演进与兼容性意识

### 主要内容
- Netscape 起源与标准化历程
- 核心（ECMAScript）、文档对象模型、浏览器对象模型的分工
- ES3 至 ES2019 各版本关键特性概览

### 章节作业
1. 画一张「JavaScript 三层实现」关系图（核心 / DOM / BOM）。
2. 查阅 [ECMA-262](https://tc39.es/ecma262/) 与 Can I use，列出你当前开发环境支持的 ES 版本。
3. 用 200 字简述「JavaScript ≠ ECMAScript」的常见误解。

---

## 第 2 章 HTML 中的 JavaScript

### 小节主题
2.1 script 元素 | 2.2 行内代码与外部文件 | 2.3 文档模式 | 2.4 noscript 元素 | 2.5 小结

### 学习主题
- 脚本加载方式与性能
- 文档模式（DOCTYPE）对渲染的影响
- 渐进增强与 noscript

### 主要内容
- `async` / `defer`、动态插入脚本
- 内联 vs 外部文件的取舍
- 标准模式与混杂模式
- 无 JavaScript 时的降级方案

### 章节作业
1. 创建 HTML 页面，分别用 `async`、`defer`、无属性三种方式加载脚本，用 Performance 面板对比执行顺序。
2. 实现动态 `document.createElement('script')` 加载并带 `onload` 回调。
3. 对比有/无 `<!DOCTYPE html>` 时 `document.compatMode` 的值。

---

## 第 3 章 语言基础

### 小节主题
3.1 语法 | 3.2 关键字与保留字 | 3.3 变量 | 3.4 数据类型 | 3.5 操作符 | 3.6 语句 | 3.7 函数 | 3.8 小结

### 学习主题
- 变量声明（var / let / const）与暂时性死区
- 原始类型、类型转换与相等性
- 操作符优先级与流程控制
- 函数声明基础

### 主要内容
- 标识符、注释、严格模式
- 8 种数据类型及 `typeof`、`instanceof`
- 一元/二元/位操作符、逻辑操作符、?? 与 ?.
- if、for、switch、break/continue
- 函数声明、参数、返回值

### 章节作业
1. 实现类型判断工具 `getType(value)`，区分 null、数组、Date、普通对象。
2. 手写 10 道「== vs ===」判断题并解释原因。
3. 用 `let`/`const` 重写一段 var 代码，说明变量提升差异。
4. 实现 FizzBuzz、九九乘法表（练习循环与函数）。

---

## 第 4 章 变量、作用域与内存

### 小节主题
4.1 原始值与引用值 | 4.2 执行上下文与作用域 | 4.3 垃圾回收 | 4.4 小结

### 学习主题
- 值传递 vs 引用传递
- 执行上下文、作用域链、块级作用域
- 内存管理与常见泄漏

### 主要内容
- 栈与堆中的存储方式
- 全局/函数/块级作用域，`var` 与 `let`/`const` 差异
- 标记清除、引用计数、V8 优化与泄漏场景

### 章节作业
1. 写 demo 证明修改引用类型属性会影响原对象，而重新赋值不会。
2. 画出下面代码的作用域链：`var a=1; function foo(){ let b=2; function bar(){ console.log(a,b); } bar(); }`
3. 列举 3 种内存泄漏场景（如未清除的定时器、闭包、DOM 引用）并各写修复示例。
4. （选做）用 Chrome Memory 快照对比泄漏前后的堆占用。

---

## 第 5 章 基本引用类型

### 小节主题
5.1 Date | 5.2 RegExp | 5.3 原始值包装类型 | 5.4 单例内置对象 | 5.5 小结

### 学习主题
- 日期格式化与时区
- 正则表达式语法与常用模式
- 包装类型与 Global/Math 内置对象

### 主要内容
- `Date` 创建、解析、格式化
- `RegExp` 元字符、标志位、exec/test、捕获组
- String/Number/Boolean 包装类型
- `globalThis`、`encodeURI`、`Math` 方法

### 章节作业
1. 实现 `formatDate(date, pattern)`，支持 `YYYY-MM-DD HH:mm:ss`。
2. 用正则验证邮箱、手机号、身份证号（简化版），并写单元测试用例。
3. 实现 `truncate(str, maxLen)` 使用 `String` 包装方法。
4. 用 `Math` 实现随机整数、角度转弧度工具函数。

---

## 第 6 章 集合引用类型

### 小节主题
6.1 Object | 6.2 Array | 6.3 定型数组 | 6.4 Map | 6.5 WeakMap | 6.6 Set | 6.7 WeakSet | 6.8 迭代与扩展操作 | 6.9 小结

### 学习主题
- 对象字面量与属性描述符
- 数组算法与迭代方法
- Map/Set 与 Weak 集合的适用场景
- 扩展运算符与可迭代协议

### 主要内容
- 对象创建、合并、属性特性
- 数组稀疏、排序、map/filter/reduce
- TypedArray 与二进制数据
- Map/WeakMap、Set/WeakSet API
- 解构、扩展运算符

### 章节作业
1. 实现深拷贝（处理对象、数组、Date，循环引用可选）。
2. 用 `reduce` 实现 `groupBy(arr, keyFn)`。
3. 分别用 Object、Map 存储 1 万个键值，对比读写直觉与键类型限制。
4. 用 Set 对数组去重；用 WeakMap 为 DOM 节点挂私有数据（若仅在浏览器）。

---

## 第 7 章 迭代器与生成器

### 小节主题
7.1 理解迭代 | 7.2 迭代器模式 | 7.3 生成器 | 7.4 小结

### 学习主题
- 可迭代协议与迭代器协议
- 自定义迭代器
- 生成器函数与 yield

### 主要内容
- `Symbol.iterator`、for-of
- 迭代器对象 `{ next() }`
- 生成器、yield*、异步生成器入门

### 章节作业
1. 为「范围类」`Range(start, end)` 实现 `[Symbol.iterator]`。
2. 用生成器实现斐波那契数列（惰性求值）。
3. 用 `yield*` 组合两个生成器。
4. （选做）将树结构 `[{id, children}]` 转为 for-of 可遍历的「扁平节点流」。

---

## 第 8 章 对象、类与面向对象编程

### 小节主题
8.1 理解对象 | 8.2 创建对象 | 8.3 继承 | 8.4 类 | 8.5 小结

### 学习主题
- 属性描述符与对象操作 API
- 工厂模式、构造函数、原型模式
- 原型链继承与组合继承
- ES6 class 语法

### 主要内容
- 合并、冻结、密封、`Object.defineProperty`
- 原型、`prototype`、`new` 机制
- 寄生组合式继承
- class、constructor、static、extends、super

### 章节作业
1. 用三种方式创建「Person」：工厂、构造函数+原型、class。
2. 实现 `Shape` → `Rectangle` → `Square` 继承体系，含 `area()` 方法。
3. 用 `Object.create` 实现原型式继承 demo。
4. 解释「构造函数 + 原型」混用模式为何节省内存（可画图）。

---

## 第 9 章 代理与反射

### 小节主题
9.1 代理基础 | 9.2 代理捕获器与反射方法 | 9.3 代理模式 | 9.4 小结

### 学习主题
- Proxy 拦截对象操作
- Reflect 与 trap 一一对应
- 代理的典型设计模式

### 主要内容
- `new Proxy(target, handler)`
- get/set/has/apply/construct 等 trap
- 数据绑定、属性验证、函数与构造函数代理

### 章节作业
1. 用 Proxy 实现只读对象（禁止 set、delete）。
2. 用 Proxy + Reflect 实现「负数索引访问数组」：`arr[-1]` 等价最后一项。
3. 实现简单响应式：对象属性变化时打印日志（模拟 Vue 2 思路）。
4. 用代理包装函数，统计调用次数与耗时。

---

## 第 10 章 函数

### 小节主题
10.1 箭头函数 | 10.2 函数名 | 10.3 理解参数 | 10.4 没有重载 | 10.5 默认参数值 | 10.6 参数扩展与收集 | 10.7–10.12 声明与表达式 | 10.9 函数内部 | 10.10 属性与方法 | 10.13 尾调用优化 | 10.14 闭包 | 10.15 IIFE | 10.16 私有变量 | 10.17 小结

### 学习主题
- 箭头函数与 this 绑定
- 默认参数、rest/spread
- 闭包、IIFE、模块模式
- 递归与尾调用优化

### 主要内容
- 函数声明提升 vs 函数表达式
- `arguments`、`caller`（遗留）
- `call/apply/bind`
- 闭包与私有变量实现
- 立即执行函数表达式

### 章节作业
1. 写 5 个对比题：箭头函数 vs 普通函数的 `this`、`arguments`、构造函数。
2. 用闭包实现计数器 `createCounter()`，含 `increment`、`decrement`、`get`。
3. 用 IIFE + 闭包实现模块模式，导出 `add`/`getCount`。
4. 实现 `curry(fn)` 与 `compose(f, g)`。
5. 用 `bind` 修复循环中 `setTimeout` 打印索引的经典 bug。

---

## 第 11 章 期约与异步函数

### 小节主题
11.1 异步编程 | 11.2 期约 | 11.3 异步函数 | 11.4 小结

### 学习主题
- 同步/异步与事件循环
- Promise 状态与链式调用
- async/await 与错误处理

### 主要内容
- 回调与「回调地狱」
- Promise 构造、then/catch/finally、Promise.all/race/allSettled
- async 函数、await、并行与串行
- 未捕获 rejection 处理

### 章节作业
1. 手写 `Promise.all`（简化版）。
2. 将「回调风格」`getData(cb)` 改写为 Promise 与 async/await 两种形式。
3. 实现顺序请求：先取用户，再取该用户订单（含错误处理）。
4. 实现 `delay(ms)` 与 `retry(fn, times)`。
5. 用 `Promise.allSettled` 批量请求 3 个 API 并汇总成功/失败。

---

## 第 12 章 BOM

### 小节主题
12.1 window 对象 | 12.2 location 对象 | 12.3 navigator 对象 | 12.4 screen 对象 | 12.5 history 对象 | 12.6 小结

### 学习主题
- 浏览器窗口与全局对象
- URL 解析与导航
- 浏览器信息与屏幕
- 历史记录操作

### 主要内容
- `window`、弹窗、定时器、`postMessage`
- `location` 属性与方法
- `navigator` 客户端信息
- `screen`、`history.pushState`

### 章节作业
1. 实现查询字符串解析器 `parseQuery(search)` → 对象。
2. 用 `history.pushState` 做无刷新的 Tab 切换 demo。
3. 封装 `go(url)` 支持相对路径与 query 合并。
4. 用 `setTimeout`/`setInterval` 实现可暂停的倒计时组件（浏览器环境）。

---

## 第 13 章 客户端检测

### 小节主题
13.1 能力检测 | 13.2 用户代理检测 | 13.3 软件与硬件检测 | 13.4 小结

### 学习主题
- 特性检测优先于 UA 嗅探
- 渐进增强与优雅降级
- 现代 API 检测设备能力

### 主要内容
- `in` 运算符与 typeof 能力检测
- 用户代理字符串的局限
- 地理位置、电池、网络、GPU 等检测

### 章节作业
1. 编写 `supports(feature)` 检测 localStorage、Promise、fetch、WebGL。
2. 讨论题：为何优先能力检测？写 3 条 UA 检测的弊端。
3. 实现响应式布局：用 `matchMedia` 切换移动端/桌面端 UI。
4. （选做）读取 `navigator.connection` 显示网络类型提示。

---

## 第 14 章 DOM

### 小节主题
14.1 节点层级 | 14.2 DOM 编程 | 14.3 MutationObserver 接口 | 14.4 小结

### 学习主题
- DOM 节点树与节点类型
- 节点查询、创建、插入、删除
- 变更观察与性能

### 主要内容
- Document、Element、Text、Comment 等节点
- 子树访问、动态创建、`innerHTML` 风险
- `MutationObserver` 监听 DOM 变化

### 章节作业
1. 纯 DOM API 实现 Todo List（增删改、切换完成态）。
2. 用 `DocumentFragment` 批量插入 1000 个 li，对比直接 innerHTML 的性能。
3. 用 `MutationObserver` 监听某容器子节点变化并打印日志。
4. 实现 `$(selector)` 返回首个匹配元素（不使用 querySelector 以外的库）。

---

## 第 15 章 DOM 扩展

### 小节主题
15.1 Selectors API | 15.2 元素遍历 | 15.3 HTML5 | 15.4 专有扩展 | 15.5 小结

### 学习主题
- CSS 选择器 API
- 元素兄弟/父子遍历
- HTML5 标准 DOM 扩展

### 主要内容
- `querySelector` / `querySelectorAll`
- `children`、`nextElementSibling` 等
- `classList`、`dataset`、自定义 data 属性
- 专有扩展（了解即可）

### 章节作业
1. 用 `classList` 实现手风琴组件。
2. 用 `dataset` 存储配置并驱动组件行为。
3. 实现表格排序：点击表头按列排序（DOM 操作）。
4. 用 Selectors API 实现「事件委托」处理动态列表点击。

---

## 第 16 章 DOM2 和 DOM3

### 小节主题
16.1 DOM 的演进 | 16.2 样式 | 16.3 遍历 | 16.4 范围 | 16.5 小结

### 学习主题
- DOM 标准演进
- 样式计算与动态样式
- NodeIterator、TreeWalker
- Range 与选区

### 主要内容
- DOM Level 0/1/2/3 差异
- `getComputedStyle`、样式表操作
- 节点遍历器
- `Range` 操作与文本选区

### 章节作业
1. 用 JavaScript 切换主题（CSS 变量 + class）。
2. 实现「高亮搜索关键词」：用 Range 包裹匹配文本。
3. 用 `TreeWalker` 统计页面中所有 `a` 标签数量。
4. 读取元素计算样式，实现「吸顶」导航（判断 `offsetTop` 与 scroll）。

---

## 第 17 章 事件

### 小节主题
17.1 事件流 | 17.2 事件处理程序 | 17.3 事件对象 | 17.4 事件类型 | 17.5 内存与性能 | 17.6 模拟事件 | 17.7 小结

### 学习主题
- 捕获、目标、冒泡
- 事件注册与委托
- 常用 UI/鼠标/键盘/触摸事件
- 性能优化与合成事件

### 主要内容
- `addEventListener`、移除、委托
- `event.target`、`preventDefault`、`stopPropagation`
- load、resize、scroll、click、input 等
- 事件委托、防抖节流、自定义事件

### 章节作业
1. 用事件委托实现动态列表的删除按钮。
2. 实现输入框防抖搜索（300ms）。
3. 实现简易拖拽（mousedown/mousemove/mouseup）。
4. 封装 `on(el, type, selector, handler)` 支持委托。
5. 用 `CustomEvent` 实现组件间通信 demo。

---

## 第 18 章 动画与 Canvas 图形

### 小节主题
18.1 requestAnimationFrame | 18.2 基本的画布功能 | 18.3 2D 绘图上下文 | 18.4 WebGL | 18.5 小结

### 学习主题
- 流畅动画与 rAF
- Canvas 2D 绑图
- WebGL 入门概念

### 主要内容
- `requestAnimationFrame` vs `setInterval`
- 画布尺寸、路径、填充、描边、变换
- 图像绘制、文本、合成
- WebGL 上下文（概览）

### 章节作业
1. 用 rAF 实现小球弹跳动画。
2. 在 Canvas 上绘制柱状图（给定数组数据）。
3. 实现简单签名板（鼠标/触摸绘制，可清空）。
4. （选做）用 Canvas 做图片裁剪预览。

---

## 第 19 章 表单脚本

### 小节主题
19.1 表单基础 | 19.2 文本框编程 | 19.3 选择框编程 | 19.4 表单序列化 | 19.5 富文本编辑 | 19.6 小结

### 学习主题
- 表单元素与提交
- 文本框校验与格式化
- 序列化与 Ajax 提交
- contenteditable 富文本

### 主要内容
- form 元素、submit 事件、阻止默认提交
- 文本选择、过滤、自动校验
- select 多选与选项操作
- `FormData`、字段序列化
- `contenteditable` 基础

### 章节作业
1. 实现注册表单：必填、邮箱格式、密码强度、实时错误提示。
2. 实现 `serializeForm(form)` 返回 URL 编码字符串和 JSON 两种格式。
3. 自定义 select：用 div 模拟下拉（练习 DOM + 事件）。
4. 阻止表单默认提交，用 fetch 异步提交并显示结果。

---

## 第 20 章 JavaScript API

### 小节主题
20.1 Atomics 与 SharedArrayBuffer | 20.2 跨上下文消息 | 20.3 Encoding API | 20.4 File 与 Blob | 20.5 媒体元素 | 20.6 原生拖放 | 20.7 Notifications | 20.8 Page Visibility | 20.9 Streams | 20.10 计时 API | 20.11 Web 组件 | 20.12 Web Cryptography | 20.13 小结

### 学习主题
- 二进制与线程间共享（了解）
- 文件、编码、媒体、拖放
- 通知、可见性、流、高精度计时
- 自定义元素与 Shadow DOM
- 加密 API 基础

### 主要内容
- `postMessage`、MessageChannel
- `TextEncoder`/`TextDecoder`
- FileReader、Blob、Object URL
- 音视频、DnD、Notification、Page Visibility
- Streams、Performance Observer
- Custom Elements、Shadow DOM
- `crypto.subtle` 概览

### 章节作业
1. 实现图片上传预览（FileReader + Blob URL）。
2. 用 Page Visibility API 在切后台时暂停视频/动画。
3. 实现原生拖放排序列表。
4. （选做）注册 Custom Element `<user-card>` 显示姓名与头像。
5. 用 Performance API 测量某函数执行耗时。

---

## 第 21 章 错误处理与调试

### 小节主题
21.1 浏览器错误报告 | 21.2 错误处理 | 21.3 调试技术 | 21.4 旧版 IE 的常见错误 | 21.5 小结

### 学习主题
- try/catch 与错误类型
- 全局错误与 Promise rejection
- DevTools 调试技巧

### 主要内容
- `Error`、`try/catch/finally`、`throw`
- `window.onerror`、`unhandledrejection`
- 断点、调用栈、console 技巧
- 常见 IE 错误（了解）

### 章节作业
1. 封装 `safeJsonParse(str)` 失败时返回默认值而非抛错。
2. 全局监听 `error` 与 `unhandledrejection`，上报到数组日志。
3. 故意制造 3 种错误（引用错误、类型错误、异步 rejection）并练习调试。
4. 写一份「团队调试 checklist」（断点、Network、Sources 等）。

---

## 第 22 章 处理 XML

### 小节主题
22.1 浏览器对 XML DOM 的支持 | 22.2 浏览器对 XPath 的支持 | 22.3 浏览器对 XSLT 的支持 | 22.4 小结

### 学习主题
- XML DOM 解析与操作
- XPath 查询
- XSLT 转换（了解）

### 主要内容
- `DOMParser`、`XMLSerializer`
- XPath `evaluate`
- XSLTProcessor 基础

### 章节作业
1. 解析给定 XML 字符串，读取节点文本与属性。
2. 用 XPath 查询 XML 中所有 `<item id="...">`。
3. 讨论题：现代 Web 中 XML 的使用场景还有哪些？（RSS、SVG、配置等）

---

## 第 23 章 JSON

### 小节主题
23.1 语法 | 23.2 解析与序列化 | 23.4 小结

### 学习主题
- JSON 语法规则
- `JSON.parse` / `JSON.stringify` 与 reviver/replacer

### 主要内容
- 对象、数组、值类型限制
- 解析错误、循环引用、toJSON 方法
- 深拷贝与序列化陷阱

### 章节作业
1. 实现 `deepClone(obj)` 基于 JSON 并说明局限性；再实现完整版。
2. 用 replacer 过滤序列化时的函数与 undefined。
3. 用 reviver 将 ISO 日期字符串自动转为 Date。
4. 设计 API 响应 JSON Schema（手写即可）并写解析代码。

---

## 第 24 章 网络请求与远程资源

### 小节主题
24.1 XMLHttpRequest | 24.2 进度事件 | 24.3 跨源资源共享 | 24.4 替代性跨源技术 | 24.5 Fetch API | 24.6 Beacon API | 24.7 Web Socket | 24.8 安全 | 24.9 小结

### 学习主题
- XHR 与 Fetch 对比
- CORS 与跨域方案
- 实时通信与安全

### 主要内容
- XHR 请求、响应、进度
- CORS 预检、简单请求
- JSONP（遗留）
- Fetch、Headers、Request、Response
- `sendBeacon`、WebSocket
- CSRF、XSS 防护意识

### 章节作业
1. 用 Fetch 封装 `request(url, options)` 支持超时与 JSON 自动解析。
2. 实现带上传进度的文件上传（XHR `upload.onprogress`）。
3. 用 WebSocket 实现简易聊天室（或 echo 服务对接 public ws API）。
4. 说明 CORS 预检何时触发，写 OPTIONS 请求示例（文档即可）。
5. 对比 Fetch 与 XHR 的 5 点差异。

---

## 第 25 章 客户端存储

### 小节主题
25.1 cookie | 25.2 Web Storage | 25.3 IndexedDB | 25.4 小结

### 学习主题
- Cookie 与会话管理
- localStorage / sessionStorage
- IndexedDB 结构化存储

### 主要内容
- Cookie 属性：过期、路径、Secure、HttpOnly、SameSite
- Storage 事件与容量
- IndexedDB 对象仓库与事务

### 章节作业
1. 封装 `cookie.set/get/remove`。
2. 用 localStorage 实现主题偏好持久化。
3. 实现「最近阅读」列表（最多 10 条，IndexedDB 或 localStorage）。
4. （选做）用 IndexedDB 存储 Todo 数据并支持按标签查询。

---

## 第 26 章 模块

### 小节主题
26.1 理解模块模式 | 26.2 凑合的模块系统 | 26.3 ES6 之前的模块加载器 | 26.4 使用 ES6 模块 | 26.5 小结

### 学习主题
- 模块模式与命名空间
- CommonJS、AMD 历史
- ES Module：import/export

### 主要内容
- 避免全局污染、模块模式
- 手工模块、YUI、RequireJS 等（了解）
- `export`/`import`、默认导出、动态 import
- 循环依赖与树摇

### 章节作业
1. 用原生 ES Module 拆分项目：`utils.js`、`api.js`、`main.js`。
2. 实现动态 import：按路由懒加载模块（可用简单 hash 路由）。
3. 对比 CommonJS 与 ES Module 的 4 点差异（文档）。
4. 配置 Vite 或 Webpack 最小项目，验证打包后仍能运行。

---

## 第 27 章 工作者线程

### 小节主题
27.1 工作者线程简介 | 27.2 专用工作者线程 | 27.3 共享工作者线程 | 27.4 服务工作者线程 | 27.5 小结

### 学习主题
- 主线程与 Worker 分工
- Dedicated Worker、Shared Worker
- Service Worker 与离线缓存

### 主要内容
- Worker 创建、`postMessage`、 transferable
- SharedWorker 多页面共享
- Service Worker 生命周期、fetch 拦截、Cache API

### 章节作业
1. 用 Dedicated Worker 计算大数组素数或斐波那契，避免阻塞 UI。
2. 主线程与 Worker 互传 TypedArray（transferable）。
3. （选做）注册 Service Worker 缓存静态资源，离线可访问。
4. 画主线程、Worker、Service Worker 职责对比表。

---

## 第 28 章 最佳实践

### 小节主题
28.1 可维护性 | 28.2 性能 | 28.3 部署 | 28.4 小结

### 学习主题
- 代码组织、命名、解耦
- 性能测量与优化
- 构建、压缩、部署流程

### 主要内容
- 松散耦合、注释、编码规范
- 作用域链、重排重绘、脚本延迟、缓存
- 构建工具、压缩、CDN、监控

### 章节作业
1. 重构一段「意大利面条」代码：拆分函数、减少全局变量。
2. 用 Lighthouse 分析 demo 页，列出 5 条可改进项并实施 2 条。
3. 制定个人「JavaScript 编码规范」1 页（命名、错误处理、异步等）。
4. 为前面某章 Todo 项目补充：ESLint + 生产构建 + 部署到静态托管。

---

## 附录学习建议

| 附录 | 主题 | 建议 |
|------|------|------|
| A | ES2018 和 ES2019 | 对照 MDN 补学 Rest/Spread 属性、异步迭代、flat 等 |
| B | 严格模式 | 在新项目中默认 `'use strict'` |
| C | JavaScript 库和框架 | 选 React 或 Vue 官方文档深入一门 |
| D | JavaScript 工具 | 掌握 npm、ESLint、Prettier、打包工具 |

---

## 推荐学习路径（约 16–20 周）

| 周次 | 章节 | 检验标准 |
|------|------|----------|
| 1 | 1–2 | 能正确配置脚本加载 |
| 2–3 | 3–4 | 独立完成 20 道基础题 |
| 4 | 5–6 | 完成深拷贝与 Map/Set 练习 |
| 5 | 7–8 | 实现 class 继承小项目 |
| 6 | 9–10 | 闭包与模块模式 demo |
| 7 | 11 | 异步项目（多接口串联） |
| 8–9 | 12–17 | 浏览器端 Todo + 事件委托 |
| 10 | 18–19 | Canvas 或表单小作品 |
| 11 | 20–21 | 文件上传 + 错误监控 |
| 12 | 22–25 | 网络 + 存储综合练习 |
| 13–14 | 26–27 | ES Module + Worker 项目 |
| 15–16 | 28 + 附录 | 完整静态站点上线 |

---

## 每章学习检查清单（通用）

- [ ] 阅读本章并标注不理解的小节
- [ ] 对照小结回顾各节主题
- [ ] 手写/运行书中关键示例
- [ ] 完成本章作业至少 60%
- [ ] 用 3 句话向他人讲解本章核心

---

*生成说明：章标题与小节主题来自官方目录（豆瓣/图灵第4版）；小结内容按各节主题归纳；作业为配套实操题，非书中原题。*
