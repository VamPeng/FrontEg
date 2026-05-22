/**
 * 第26章 模块 — 使用 ES6 模块
 * 示例: 01-模块入口.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-模块入口.js
 */

/**
 * 26.4 ES6 模块 — 入口文件（仅演示 import 用法）
 */
import { add, mul } from './math.js';
import { PI } from './constants.js';

console.log('add(2,3):', add(2, 3));
console.log('mul(4,5):', mul(4, 5));
console.log('PI:', PI);
