/**
 * 第24章 网络请求与远程资源 — 进度事件
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 24.2 进度事件 — upload.onprogress / download
 */
const xhr = new XMLHttpRequest();
xhr.upload.onprogress = (e) => {
  if (e.lengthComputable) {
    const pct = ((e.loaded / e.total) * 100).toFixed(1);
    console.log('上传进度:', pct + '%');
  }
};
xhr.onprogress = (e) => {
  if (e.lengthComputable) {
    console.log('下载:', e.loaded, '/', e.total);
  }
};
console.log('lengthComputable 为 false 时无法算百分比');
console.log('大文件上传用 XHR + FormData 监控 upload 进度');
if (typeof XMLHttpRequest === 'undefined') console.log('浏览器中演示真实进度');
