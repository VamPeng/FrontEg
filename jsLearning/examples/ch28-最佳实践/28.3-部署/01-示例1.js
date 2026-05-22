/**
 * 第28章 最佳实践 — 部署
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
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
console.log('CI: push -> test -> build -> 部署到 Pages/OSS');
