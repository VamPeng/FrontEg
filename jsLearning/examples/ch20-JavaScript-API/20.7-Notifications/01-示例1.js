/**
 * 第20章 JavaScript API — Notifications
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.7 Notifications — 权限与本地通知
 */
async function demoNotify() {
  if (!('Notification' in window)) {
    console.log('不支持 Notification');
    return;
  }
  const perm = await Notification.requestPermission();
  console.log('权限:', perm);
  if (perm === 'granted') {
    const n = new Notification('学习提醒', { body: '第20章 Notifications' });
    n.onclick = () => console.log('通知被点击');
  }
}
demoNotify().catch(console.error);
console.log('需 HTTPS; 用户可能拒绝权限');
