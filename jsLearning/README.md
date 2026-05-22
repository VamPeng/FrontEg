# JavaScript 高级程序设计（第4版）学习仓库

## 目录结构

```
jsLearning/
├── JavaScript高级程序设计-第4版-学习大纲.md   # 学习大纲与作业
├── examples/                                  # 按章节组织的代码示例
│   ├── ch01-什么是JavaScript/
│   │   ├── 1.1-历史/
│   │   │   ├── 01-示例A.js      # 每个文件仅一个示例
│   │   │   ├── 02-示例B.js
│   │   │   └── README.md
│   │   └── ...
│   └── ch28-最佳实践/
├── scripts/
│   ├── generate-examples.mjs    # 从元数据生成 examples
│   └── data/                    # 章节示例源码定义
└── package.json
```

## 如何使用

### 1. Node 环境示例（第 1–11 章等）

进入小节目录，**每个 .js 文件只含一个示例**：

```bash
node examples/ch03-语言基础/3.1-语法/01-语法.js
```

或从项目根目录：

```bash
npm run demo -- ch03-语言基础/3.1-语法/01-语法.js
```

### 2. 浏览器环境示例（第 2、12–28 章部分小节）

用 Live Server 打开对应示例的 `.html`（与 `.js` 同名），例如：

```
examples/ch14-DOM/14.1-DOM节点/01-节点类型.html
```

### 3. 重新生成示例

修改 `scripts/data/*.mjs` 后执行：

```bash
npm run generate
```

## 学习建议

1. 先读 `学习大纲.md` 对应章节
2. 打开该章 `examples/chXX-.../` 下各小节 `demo.js`
3. 修改代码、观察输出，完成大纲中的章节作业
