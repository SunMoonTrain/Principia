// 有的电脑把系统字体换成了只有一种粗细的字体（常见于 Windows 上替换了微软雅黑、Segoe UI），
// font-weight 写了也不起作用，浏览器也不会自己合成粗体。
// 这里量一下正文字体在常规和加粗时的宽度：一样宽就说明粗体没生效，给 <html> 加上 no-bold，
// 由样式表用描边把加粗的字补出来（见 global.css 里的 .no-bold）。

/** 粗体没生效时给 <html> 加 no-bold；返回有没有加。 */
export function markMissingBold(doc: Document = document): boolean {
  const probe = doc.createElement('span');
  probe.textContent = 'Hamburgefonstiv 0123456789';
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:100px;font-weight:400';
  doc.body.appendChild(probe);
  const regular = probe.getBoundingClientRect().width;
  probe.style.fontWeight = '700';
  const bold = probe.getBoundingClientRect().width;
  probe.remove();
  // 量不出宽度（没有排版的环境）时不下结论
  const missing = regular > 0 && Math.abs(bold - regular) < 0.5;
  doc.documentElement.classList.toggle('no-bold', missing);
  return missing;
}
