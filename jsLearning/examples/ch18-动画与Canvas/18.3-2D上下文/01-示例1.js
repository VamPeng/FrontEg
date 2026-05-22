/**
 * 第18章 动画与Canvas图形 — 2D绘图上下文
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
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
console.log('已绘制矩形、圆、简易柱状图');
