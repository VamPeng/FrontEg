/**
 * 将一节中的多段示例代码拆成多个独立文件（每文件一个知识点）
 */

/** 从注释首行提取简短文件名（最多 12 个字符） */
function slugFromBlock(block, index) {
  const firstLine = block.split('\n')[0] ?? '';
  const m = firstLine.match(/\/\*\*\s*(?:[\d.]+\s*)?(.+?)(?:\s*—|\s*\*\/|$)/);
  let label = m?.[1]?.trim() ?? `示例${index + 1}`;
  label = label.replace(/\*\/.*$/, '').trim();
  const short = [...label].slice(0, 12).join('');
  const slug = short
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\w\u4e00-\u9fa5-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return slug || `example-${index + 1}`;
}

/** 去掉占位用的空 console.log */
function cleanBlock(code) {
  return code
    .split('\n')
    .filter((line) => !/补充演示\s*\d/.test(line))
    .join('\n')
    .trim();
}

/** 单个大块按「数组/集合操作方法」拆成多个独立示例 */
function splitByOperations(block) {
  const lines = block.split('\n');
  const headerLines = [];
  const bodyLines = [];
  let inHeader = true;

  for (const line of lines) {
    if (inHeader && (line.trim().startsWith('/**') || /^const |^let |^var /.test(line.trim()))) {
      headerLines.push(line);
      if (/^const |^let |^var /.test(line.trim()) && !line.includes('=>')) {
        // 仅把紧邻的声明算作 setup，遇到 console 进 body
      }
      if (line.trim().startsWith('/**')) continue;
    }
    if (inHeader && line.trim().startsWith('console.log')) {
      inHeader = false;
    }
    if (inHeader && !line.trim().startsWith('/**') && !/^const |^let |^var /.test(line.trim())) {
      inHeader = false;
    }
    (inHeader ? headerLines : bodyLines).push(line);
  }

  // 重新划分：setup = /** + const 声明
  const setup = [];
  const rest = [];
  let pastDecl = false;
  for (const line of lines) {
    if (line.trim().startsWith('/**') || (!pastDecl && /^const |^let |^var /.test(line.trim()))) {
      setup.push(line);
      if (/^const |^let |^var /.test(line.trim())) pastDecl = true;
    } else {
      rest.push(line);
    }
  }

  if (rest.length < 4) return [block];

  // 在新一条「操作方法」语句开始前拆分（每条语句一个文件）
  const operationStart =
    /^(\w+)\.(push|pop|shift|unshift|splice)\(|^const \w+ = .+\.(map|filter|reduce|find|flat)\(/;

  const groups = [];
  let current = [...setup];

  for (const line of rest) {
    const isNewTopic =
      current.length > setup.length && operationStart.test(line.trim());

    if (isNewTopic) {
      groups.push(current.join('\n').trim());
      current = [...setup];
    }
    current.push(line);
  }
  if (current.length > setup.length) {
    groups.push(current.join('\n').trim());
  }

  return groups.length > 1 ? groups : [block];
}

/**
 * @param {string} code
 * @returns {{ filename: string, code: string }[]}
 */
export function splitSectionCode(code) {
  const trimmed = cleanBlock(code.trim());
  if (!trimmed) return [];

  const rawParts = trimmed.split(/(?=\/\*\*)/).map((p) => p.trim()).filter(Boolean);

  const expanded = [];
  for (const part of rawParts) {
    const sub = splitByOperations(part);
    expanded.push(...sub);
  }

  const parts = expanded.length ? expanded : [trimmed];

  return parts.map((block, index) => {
    const slug = slugFromBlock(block, index);
    const num = String(index + 1).padStart(2, '0');
    return {
      filename: `${num}-${slug}.js`,
      code: block.startsWith('/**') ? block : `/** 示例 ${index + 1} */\n${block}`,
    };
  });
}
