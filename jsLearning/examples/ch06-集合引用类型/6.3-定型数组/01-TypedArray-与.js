/**
 * 第 6 章 集合引用类型 — 6.3 定型数组
 * 示例: 01-TypedArray-与.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-TypedArray-与.js
 */

/** 6.3 TypedArray 与 ArrayBuffer */
const buffer = new ArrayBuffer(16);
console.log('=== 二进制数据 ===');
console.log('ArrayBuffer 字节:', buffer.byteLength);
const int32 = new Int32Array(buffer);
int32[0] = 42;
int32[1] = 100;
console.log('Int32Array:', [...int32]);
const float64 = new Float64Array(4);
float64.set([1.1, 2.2, 3.3]);
console.log('Float64Array:', [...float64]);
const fromArr = new Int8Array([1, -1, 127]);
console.log('from 数组:', [...fromArr]);
console.log('BYTES_PER_ELEMENT:', Int32Array.BYTES_PER_ELEMENT);
const view = new DataView(buffer);
view.setInt16(0, 256);
console.log('DataView getInt16:', view.getInt16(0));
console.log('用途: WebGL、文件解析、网络协议');
console.log('与普通 Array 不同: 固定类型、连续内存');
console.log('Uint8Array 常用于 Blob/File 处理');
