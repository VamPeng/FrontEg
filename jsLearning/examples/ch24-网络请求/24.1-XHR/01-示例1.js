/**
 * 第24章 网络请求与远程资源 — XMLHttpRequest
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 24.1 XMLHttpRequest — 经典 Ajax
 */
function xhrGet(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.responseType = 'json';
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.response);
      else reject(new Error('HTTP ' + xhr.status));
    };
    xhr.onerror = () => reject(new Error('network'));
    xhr.send();
  });
}
console.log('XHR 步骤: open -> setRequestHeader -> send -> onreadystatechange/onload');
console.log('现代更推荐 Fetch，XHR 仍用于上传进度等场景');
if (typeof XMLHttpRequest !== 'undefined') {
  console.log('当前环境支持 XHR');
} else {
  console.log('Node 18+ 可用 undici 或 fetch 替代');
}
