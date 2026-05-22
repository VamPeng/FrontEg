/**
 * 第20章 JavaScript API — 媒体元素
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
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
console.log('移动端注意 autoplay 策略与用户手势');
