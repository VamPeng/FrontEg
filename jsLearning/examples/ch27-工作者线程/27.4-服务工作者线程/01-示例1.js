/**
 * 第27章 工作者线程 — 服务工作者线程
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 27.4 Service Worker — 离线缓存与 fetch 拦截
 */
if (!('serviceWorker' in navigator)) {
  console.log('不支持 Service Worker');
} else {
  console.log('注册: navigator.serviceWorker.register("/sw.js")');
  console.log('生命周期: installing -> waiting -> active');
  console.log('可监听 fetch 事件实现缓存优先策略');
  console.log('需 HTTPS (localhost 除外)');
  navigator.serviceWorker.getRegistrations?.().then((regs) => {
    console.log('当前注册数:', regs.length);
  });
}
