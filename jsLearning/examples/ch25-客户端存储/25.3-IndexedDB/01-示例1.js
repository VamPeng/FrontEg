/**
 * 第25章 客户端存储 — IndexedDB (brief)
 * 示例: 01-示例1.js
 * 《JavaScript 高级程序设计》第 4 版
 *
 * 运行: node 01-示例1.js
 */

/**
 * 25.3 IndexedDB — 结构化存储（简要）
 */
function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('learning-db', 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('notes')) {
        db.createObjectStore('notes', { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
const db = await openDb();
console.log('数据库名:', db.name, '版本:', db.version);
console.log('事务: db.transaction("notes","readwrite").objectStore("notes")');
db.close();
console.log('适合离线大量结构化数据; API 偏底层可封装 Dexie 等');
