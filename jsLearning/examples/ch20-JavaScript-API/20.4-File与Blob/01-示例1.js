/**
 * 第20章 JavaScript API — File 与 Blob
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.4 File 与 Blob — 二进制对象与 Object URL
 */
const blob = new Blob(['<p>Hello</p>'], { type: 'text/html' });
console.log('Blob size:', blob.size, 'type:', blob.type);
const url = URL.createObjectURL(blob);
console.log('Object URL:', url.slice(0, 40) + '...');
const file = new File(['line1\nline2'], 'demo.txt', { type: 'text/plain' });
console.log('File name:', file.name, 'size:', file.size);
URL.revokeObjectURL(url);
console.log('FileReader: readAsText / readAsDataURL 用于上传预览');
