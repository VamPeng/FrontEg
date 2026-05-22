/**
 * 第18章 动画与Canvas图形 — WebGL概览
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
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
console.log('WebGL 用于 3D/ GPU 加速；2D 日常用 Canvas 2D 即可');
