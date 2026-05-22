/**
 * 第25章 客户端存储 — cookie
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 25.1 Cookie — 读写与属性
 */
function setCookie(name, value, days = 7) {
  const maxAge = days * 86400;
  document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAge}; path=/; SameSite=Lax`;
}
function getCookie(name) {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}
setCookie('theme', 'dark');
console.log('theme cookie:', getCookie('theme'));
console.log('全部 cookie:', document.cookie);
console.log('属性: Expires/Max-Age, Path, Domain, Secure, HttpOnly(仅服务器), SameSite');
