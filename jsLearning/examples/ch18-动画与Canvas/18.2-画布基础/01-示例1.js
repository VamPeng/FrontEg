/**
 * 第18章 动画与Canvas图形 — 基本的画布功能
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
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
console.log('getContext("2d"):', !!ctx);
