// 在被检查的小节页面里运行（page.ts 把整个文件当字符串交给浏览器求值），不在 Node 里运行，也不参加类型检查。
// 定义 window.__pageCheck = { ready, expand, scrollThrough, measure }，都返回可以 JSON 化的结果。
// 坐标都是页面坐标（CSS 像素，已经加上滚动量），给局部截图用。

(() => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pageRect = (r) => ({ x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height });
  const clip = (s, n = 60) => {
    const t = s.replace(/\s+/g, ' ').trim();
    return t.length > n ? t.slice(0, n) + '…' : t;
  };

  /** 等这一节的内容、题目、动画组件、字体都出来；超时返回原因。 */
  async function ready(timeoutMs) {
    const end = Date.now() + timeoutMs;
    while (Date.now() < end) {
      const msg = document.querySelector('.page-message');
      if (document.querySelector('article.lesson .lesson-section') && !document.querySelector('.anim-loading')) {
        await document.fonts.ready;
        await sleep(200);
        if (!document.querySelector('.anim-loading')) return { ok: true, problems: document.querySelectorAll('.problem').length };
      }
      if (msg && /读不到|找不到/.test(msg.textContent)) return { ok: false, reason: msg.textContent.trim() };
      if (document.querySelector('.not-found, .notfound')) return { ok: false, reason: '页面显示找不到这一节' };
      await sleep(100);
    }
    const loading = document.querySelectorAll('.anim-loading').length;
    if (document.querySelector('article.lesson .lesson-section')) return { ok: true, problems: document.querySelectorAll('.problem').length, slow: loading };
    return { ok: false, reason: (document.querySelector('.page-message')?.textContent ?? document.body.innerText.slice(0, 80)).trim() || '页面没有内容' };
  }

  const isHint = (b) => /^看提示 \d/.test(b.textContent.trim());
  const isGiveUp = (b) => b.textContent.trim() === '放弃，看解答' || b.textContent.trim() === '确定放弃';

  /** 每道题的提示逐级点开；有作答的题点「放弃，看解答」再「确定放弃」。返回点了多少下、还剩什么没展开。 */
  async function expand() {
    let clicks = 0;
    for (let round = 0; round < 60; round++) {
      const buttons = [...document.querySelectorAll('.problem button')].filter((b) => isHint(b) || isGiveUp(b));
      if (!buttons.length) break;
      // 每道题每轮只点一个，等 React 重画完再点下一个
      const seen = new Set();
      for (const b of buttons) {
        const card = b.closest('.problem');
        if (seen.has(card)) continue;
        seen.add(card);
        b.click();
        clicks++;
      }
      await sleep(40);
    }
    await sleep(150);
    await document.fonts.ready;
    const left = [];
    [...document.querySelectorAll('.problem')].forEach((card, i) => {
      const rest = [...card.querySelectorAll('button')].filter((b) => isHint(b) || isGiveUp(b)).map((b) => b.textContent.trim());
      if (rest.length) left.push(`第 ${i + 1} 题：${rest.join('、')}`);
    });
    return { clicks, left };
  }

  /** 从上到下滚一遍（让按需绘制的东西都画出来），再回到顶上。 */
  async function scrollThrough() {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += innerHeight * 0.9) {
      scrollTo(0, y);
      await sleep(60);
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await sleep(150);
    scrollTo(0, 0);
    await sleep(100);
  }

  /** 某个元素在这一节里的位置：「讲解 · 第 3 段」「第 2 题 · 提示 1」。 */
  function where(el) {
    const card = el.closest('.problem');
    if (card) {
      const n = [...document.querySelectorAll('.problem')].indexOf(card) + 1;
      const sub = el.closest('[data-subpart]')?.getAttribute('data-subpart');
      return `第 ${n} 题${sub ? ' · ' + sub : ''}`;
    }
    const section = el.closest('[data-part]');
    let body = el.closest('.lesson-section-body');
    // 正文外面常包着一层（.prose 之类）：一直往里走到真正一段一段排的那层
    while (body && body.children.length === 1 && body.firstElementChild.contains(el) && body.firstElementChild !== el) body = body.firstElementChild;
    if (section && body) {
      let block = el;
      while (block.parentElement && block.parentElement !== body) block = block.parentElement;
      // 段号从所在小标题（三、四级标题）之后数起
      const all = [...body.children];
      const before = all.slice(0, all.indexOf(block));
      const headAt = before.map((c) => /^H[34]$/.test(c.tagName)).lastIndexOf(true);
      const head = headAt >= 0 ? before[headAt] : null;
      const i = before.slice(headAt + 1).filter((c) => !/^H[1-6]$/.test(c.tagName)).length;
      return `${section.getAttribute('data-part')}${head ? '「' + clip(head.textContent, 16) + '」' : ''} · 第 ${i + 1} 段`;
    }
    if (el.closest('.lesson-head')) return '标题区';
    return '页面其他地方';
  }

  const texOf = (math) => math.querySelector('annotation[encoding="application/x-tex"]')?.textContent ?? math.textContent;

  function measure() {
    const issues = [];
    const add = (kind, severity, el, detail, rect) => issues.push({ kind, severity, where: el ? where(el) : '整页', detail, rect: rect ?? (el ? pageRect(el.getBoundingClientRect()) : undefined) });
    const root = document.querySelector('article.lesson') ?? document.body;
    const doc = document.documentElement;
    const page = {
      viewportWidth: doc.clientWidth, contentWidth: doc.scrollWidth, height: doc.scrollHeight, theme: doc.dataset.theme ?? '',
      inlineMath: root.querySelectorAll('.math:not(.math-display)').length, displayMath: root.querySelectorAll('.math-display').length,
      anims: root.querySelectorAll('.anim, .anim-placeholder').length, canvases: root.querySelectorAll('.anim canvas').length,
      hints: root.querySelectorAll('.problem .hint').length, solutions: root.querySelectorAll('.problem .solution').length,
    };
    if (doc.scrollWidth > doc.clientWidth + 1) {
      // 找出把页面撑宽的最外层元素
      const clipped = (e) => {
        for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowX !== 'visible') return true;
        return false;
      };
      const wide = [...document.querySelectorAll('body *')].filter((e) => !e.closest('.katex-mathml') && e.getBoundingClientRect().right > doc.clientWidth + 1 && !clipped(e));
      const outer = wide.filter((e) => !wide.some((a) => a !== e && a.contains(e)));
      add('hscroll', 'error', null, `页面能横向滚动：内容宽 ${doc.scrollWidth}，视口宽 ${doc.clientWidth}` + (outer.length ? `；撑宽的是 ${outer.slice(0, 3).map(describe).join('、')}` : ''));
    }

    // KaTeX 报错：编译时报错的公式留成 code.math-error，运行时渲染失败的是 .katex-error
    for (const e of root.querySelectorAll('.math-error, .katex-error')) add('katex-error', 'error', e, clip(e.getAttribute('title') || e.textContent, 80));

    // 行内公式断成两行：行内公式的 .katex 是行内元素，断行后会分成几个行框（getClientRects 不止一个、上下错开）；
    // 再看一串 .base（这里构建出来的类名是 katex-base）有没有后一个跑到前一个下面
    for (const m of root.querySelectorAll('.math:not(.math-display)')) {
      const k = m.querySelector('.katex') ?? m;
      const rects = [...k.getClientRects()].filter((r) => r.width > 0.5 && r.height > 0.5);
      let broken = rects.some((r) => r.top >= rects[0].bottom - 1);
      let prev = null;
      for (const b of m.querySelectorAll('.katex-html > .base, .katex-html > .katex-base')) {
        if (broken) break;
        const r = b.getBoundingClientRect();
        if (!r.width && !r.height) continue;
        if (prev && (r.top >= prev.bottom - 1 || (r.left < prev.left - 1 && r.top > prev.top + 1))) broken = true;
        prev = r;
      }
      if (broken) add('inline-break', 'error', m, clip(texOf(m), 50));
    }

    // 要左右拖的：内容里横向可滚动、而且确实放不下的盒子
    const scrollers = new Set();
    for (const e of root.querySelectorAll('*')) {
      if (e.closest('.katex') && !e.classList.contains('math-display')) continue;
      const s = getComputedStyle(e);
      if (s.overflowX === 'visible' || s.overflowX === 'clip') continue;
      if (e.scrollWidth <= e.clientWidth + 1) continue;
      if (e.closest('.section-nav')) continue;
      scrollers.add(e);
      if (e.classList.contains('math-display')) add('display-scroll', 'error', e, `${clip(texOf(e), 50)}（宽 ${e.scrollWidth}，容器 ${e.clientWidth}）`);
      else if (e.tagName === 'PRE' || e.closest('pre')) add('scroll-box', 'hint', e, `代码块要左右拖：${describe(e)}（宽 ${e.scrollWidth}，容器 ${e.clientWidth}）`);
      else add('scroll-box', 'error', e, `${describe(e)} 要左右拖（宽 ${e.scrollWidth}，容器 ${e.clientWidth}）`);
    }

    // 伸出容器的元素：比所在的栏（题目卡片、部分正文、整篇）宽出去、又不在可滚动的盒子里
    const columns = '.problem, .lesson-section-body, article.lesson';
    const walk = (el, col) => {
      for (const c of el.children) {
        const r = c.getBoundingClientRect();
        const s = getComputedStyle(c);
        if (s.display === 'none') continue;
        const out = r.width > 0 && r.height > 0 && s.position !== 'fixed' && (r.right > col.right + 1.5 || r.left < col.left - 1.5);
        if (out) {
          const isMath = c.matches('.math, .nobr') || c.querySelector(':scope > .math');
          const m = c.matches('.math') ? c : c.querySelector('.math');
          add('overflow', 'error', c, isMath && m ? `行内公式伸出 ${Math.round(Math.max(r.right - col.right, col.left - r.left))} 像素：${clip(texOf(m), 50)}` : `${describe(c)} 伸出 ${Math.round(Math.max(r.right - col.right, col.left - r.left))} 像素`);
          continue;
        }
        if (c.classList.contains('katex') || scrollers.has(c) || c.tagName === 'svg' || c.tagName === 'CANVAS') continue;
        if (s.overflowX !== 'visible') continue;
        walk(c, c.matches(columns) ? r : col);
      }
    };
    for (const body of root.querySelectorAll('.lesson-section-body')) walk(body, body.getBoundingClientRect());

    // 图和动画组件
    for (const e of root.querySelectorAll('.anim-placeholder')) add('anim', 'error', e, `只有占位框：${e.getAttribute('aria-label') ?? clip(e.textContent)}`);
    for (const e of root.querySelectorAll('.anim-loading')) add('anim', 'error', e, '动画组件一直没加载出来');
    for (const e of root.querySelectorAll('.anim-error')) add('anim', 'error', e, `动画组件报错：${clip(e.textContent, 80)}`);
    for (const c of root.querySelectorAll('.anim canvas')) {
      const r = c.getBoundingClientRect();
      if (!c.width || !c.height || r.width < 2 || r.height < 2) {
        add('anim', 'error', c.closest('.anim') ?? c, `画布大小是 0（${c.width}×${c.height}）`);
        continue;
      }
      let ctx = null;
      try {
        ctx = c.getContext('2d');
      } catch {
        ctx = null;
      }
      if (!ctx) continue; // WebGL 画布读不回像素，不判断
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      let painted = false;
      for (let i = 3; i < data.length; i += 4 * 7) if (data[i]) { painted = true; break; }
      if (!painted) add('anim', 'error', c.closest('.anim') ?? c, '画布是空的，什么都没画');
    }
    for (const f of root.querySelectorAll('figure')) {
      if (!f.querySelector('svg, img, canvas')) add('figure', 'error', f, `图是空的：${clip(f.textContent) || '（没有内容）'}`);
    }
    for (const img of root.querySelectorAll('img')) {
      if (!img.complete || !img.naturalWidth) add('image', 'error', img, `图片没加载出来：${img.getAttribute('src')}`);
    }

    // SVG 里的文字
    const svgs = [...root.querySelectorAll('svg')].filter((s) => !s.closest('.katex') && !s.parentElement.closest('svg') && (s.classList.contains('content-svg') || s.closest('figure')));
    const svgInfo = [];
    svgs.forEach((svg, k) => svgInfo.push(checkSvg(svg, k, add)));
    return { page, issues, svgs: svgInfo };
  }

  function describe(e) {
    const cls = typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '';
    return `<${e.tagName.toLowerCase()}${cls}>`;
  }

  const HIDDEN_PARENTS = 'defs, marker, symbol, clipPath, mask, pattern, metadata, title, desc';
  function visible(e) {
    if (e.closest(HIDDEN_PARENTS)) return false;
    const s = getComputedStyle(e);
    return s.display !== 'none' && s.visibility !== 'hidden' && Number(s.opacity) > 0;
  }
  const inter = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * (Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0 ? 1 : 0);
  const overlapBox = (a, b) => ({ w: Math.min(a.right, b.right) - Math.max(a.left, b.left), h: Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) });
  /** 文字框收紧到大致的字形范围：浏览器给的框按字体的上下行距算，比字形高出不少。 */
  function glyphBox(r) {
    const dy = r.height * 0.15;
    return { left: r.left + 0.5, right: r.right - 0.5, top: r.top + dy, bottom: r.bottom - dy };
  }

  function checkSvg(svg, k, add) {
    const name = `第 ${k + 1} 张 SVG${svg.getAttribute('aria-label') ? '「' + clip(svg.getAttribute('aria-label'), 20) + '」' : ''}`;
    // 画布：viewBox 映射到屏幕上的范围（没有 viewBox 就用元素本身的框）
    const er = svg.getBoundingClientRect();
    let canvas = { left: er.left, right: er.right, top: er.top, bottom: er.bottom };
    const vb = svg.viewBox && svg.viewBox.baseVal;
    const m = svg.getScreenCTM();
    if (vb && vb.width && m) {
      const p1 = new DOMPoint(vb.x, vb.y).matrixTransform(m);
      const p2 = new DOMPoint(vb.x + vb.width, vb.y + vb.height).matrixTransform(m);
      canvas = { left: Math.max(er.left, Math.min(p1.x, p2.x)), right: Math.min(er.right, Math.max(p1.x, p2.x)), top: Math.max(er.top, Math.min(p1.y, p2.y)), bottom: Math.min(er.bottom, Math.max(p1.y, p2.y)) };
    }

    // 文字单元：一个 text；里面的 tspan 自己定了位置（多行文字）时按 tspan 算
    const units = [];
    for (const t of svg.querySelectorAll('text')) {
      if (!visible(t) || !t.textContent.trim()) continue;
      const parts = [...t.querySelectorAll('tspan')].filter((s) => s.hasAttribute('x') || s.hasAttribute('y') || s.hasAttribute('dy'));
      const halo = getComputedStyle(t).stroke !== 'none' && parseFloat(getComputedStyle(t).strokeWidth) > 0;
      for (const e of parts.length > 1 ? parts : [t]) {
        const r = e.getBoundingClientRect();
        if (!r.width || !r.height || !e.textContent.trim()) continue;
        units.push({ el: e, text: t, label: clip(e.textContent, 24), r, g: glyphBox(r), halo });
      }
    }
    const textRect = (u, pad = 6) => ({ x: u.r.left + scrollX - pad, y: u.r.top + scrollY - pad, width: u.r.width + 2 * pad, height: u.r.height + 2 * pad });
    let out = 0;
    let overlap = 0;
    let onLine = 0;

    // 没写颜色的文字是纯黑，暗色主题下看不清。亮色主题下也报：页面的正文颜色不是纯黑，不会误报
    const black = units.filter((u) => getComputedStyle(u.el).fill === 'rgb(0, 0, 0)');
    if (black.length && getComputedStyle(svg).color !== 'rgb(0, 0, 0)') {
      add('svg-text-color', 'error', svg, `${name}：${black.length} 处文字没写颜色（是纯黑，暗色主题下看不清），在 <svg> 上加 fill="currentColor"：「${black[0].label}」等`, textRect(black[0], 12));
    }

    for (const u of units) {
      const g = u.g;
      const over = Math.max(canvas.left - g.left, g.right - canvas.right, canvas.top - g.top, g.bottom - canvas.bottom);
      if (over > 1) {
        out++;
        add('svg-text-out', 'error', svg, `${name}：文字「${u.label}」伸出画布 ${Math.round(over)} 像素`, textRect(u, 12));
      }
    }
    for (let i = 0; i < units.length; i++) {
      for (let j = i + 1; j < units.length; j++) {
        const a = units[i];
        const b = units[j];
        if (a.text === b.text) continue;
        const o = overlapBox(a.g, b.g);
        if (o.w > 1 && o.h > 1) {
          overlap++;
          const x = Math.min(a.r.left, b.r.left);
          const y = Math.min(a.r.top, b.r.top);
          add('svg-text-overlap', 'error', svg, `${name}：文字「${a.label}」和「${b.label}」重叠（${Math.round(o.w)}×${Math.round(o.h)} 像素）`, {
            x: x + scrollX - 8, y: y + scrollY - 8,
            width: Math.max(a.r.right, b.r.right) - x + 16, height: Math.max(a.r.bottom, b.r.bottom) - y + 16,
          });
        }
      }
    }

    // 压线：沿每条描边的线、路径、形状的轮廓每 1.5 像素取一个点，看有没有点落进文字的字形框里
    const shapes = [...svg.querySelectorAll('line, polyline, polygon, path, rect, circle, ellipse')].filter((e) => {
      if (!visible(e)) return false;
      const s = getComputedStyle(e);
      return s.stroke !== 'none' && parseFloat(s.strokeWidth) > 0 && Number(s.strokeOpacity) > 0;
    });
    const hits = new Map();
    for (const sh of shapes) {
      const br = sh.getBoundingClientRect();
      const sw = parseFloat(getComputedStyle(sh).strokeWidth) || 1;
      const cand = units.filter((u) => !u.halo && inter(u.g, { left: br.left - sw, right: br.right + sw, top: br.top - sw, bottom: br.bottom + sw }) > 0);
      if (!cand.length) continue;
      const cm = sh.getScreenCTM();
      if (!cm || typeof sh.getTotalLength !== 'function') continue;
      let len = 0;
      try {
        len = sh.getTotalLength();
      } catch {
        continue;
      }
      const scale = Math.hypot(cm.a, cm.b) || 1;
      const n = Math.min(4000, Math.max(2, Math.ceil((len * scale) / 1.5)));
      for (let i = 0; i <= n; i++) {
        const p = sh.getPointAtLength((len * i) / n).matrixTransform(cm);
        for (const u of cand) {
          const g = u.g;
          if (p.x > g.left + 1 && p.x < g.right - 1 && p.y > g.top + 1 && p.y < g.bottom - 1) {
            const key = u.el;
            if (!hits.has(key)) hits.set(key, { u, shape: sh.tagName });
          }
        }
      }
    }
    for (const { u, shape } of hits.values()) {
      onLine++;
      add('svg-text-line', 'hint', svg, `${name}：文字「${u.label}」压在 <${shape}> 的线上`, textRect(u, 12));
    }
    return { name, texts: units.length, shapes: shapes.length, out, overlap, onLine };
  }

  window.__pageCheck = { ready, expand, scrollThrough, measure };
})();
