/**
 * 第24章 网络请求与远程资源 — 安全说明
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 24.8 安全 — XSS / CSRF 防护意识
 */
const security = [
  { risk: 'XSS', tip: '输出转义，避免 innerHTML 拼接用户输入，使用 CSP' },
  { risk: 'CSRF', tip: 'SameSite Cookie、CSRF Token、校验 Origin/Referer' },
  { risk: 'MITM', tip: 'HTTPS、HSTS' },
  { risk: '敏感数据', tip: '不在 URL 传密码，HttpOnly Cookie 存会话' },
];
security.forEach((s) => console.log(s.risk + ':', s.tip));
console.log('Fetch 默认不带第三方 Cookie，credentials 需显式配置');
