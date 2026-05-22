/**
 * 第20章 JavaScript API — Page Visibility
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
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
console.log('用于节省电量与后台资源');
