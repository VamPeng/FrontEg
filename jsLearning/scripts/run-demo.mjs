/**
 * 运行指定示例文件
 * 用法:
 *   node scripts/run-demo.mjs ch03-语言基础/3.1-语法/01-语法.js
 *   npm run demo -- ch01-什么是JavaScript/1.1-历史/01-发展时间线.js
 */
import { spawn } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const target = process.argv[2];

if (!target) {
  console.log('用法: npm run demo -- <章目录>/<小节>/<示例.js>');
  console.log('示例: npm run demo -- ch03-语言基础/3.1-语法/01-语法.js');
  process.exit(1);
}

const parts = target.replace(/\\/g, '/').split('/');
const file = parts.at(-1).endsWith('.js') ? parts.pop() : '01-main.js';
const demoPath = resolve(__dirname, '..', 'examples', ...parts, file);

if (!existsSync(demoPath)) {
  console.error('文件不存在:', demoPath);
  process.exit(1);
}

const child = spawn(process.execPath, [demoPath], { stdio: 'inherit', shell: true });
child.on('exit', (code) => process.exit(code ?? 0));
