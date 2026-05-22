/**
 * 第20章 JavaScript API — Streams (brief)
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 20.9 Streams — ReadableStream 概念（简要）
 */
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue('chunk-1');
    controller.enqueue('chunk-2');
    controller.close();
  },
});
const reader = stream.getReader();
async function readAll() {
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    console.log('读到:', value);
  }
}
await readAll();
console.log('Response.body 是 ReadableStream，可 pipeThrough 转换');
