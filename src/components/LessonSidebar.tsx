// 小节页的目录栏（宽屏才显示）：这一节的目录，跟着滚动高亮当前位置；同一领域的所有小节。
// 两栏时都在左侧，目录在上、小节在下；更宽的屏是三栏，小节在正文左边、目录在右边（见 global.css）。

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import type { GraphLesson, Rich as RichValue, Tier } from '../../shared/content-types';
import { lessonPath } from '../../shared/ids';
import { useContent } from '../content/ContentContext';
import { Rich } from '../content/Rich';
import { StatusBadge } from './StatusBadge';

export interface OutlineItem {
  id: string;
  /** 文字标题，或三级标题渲染好的内容（可能含公式）。 */
  label: string | RichValue;
  depth: 1 | 2;
  tier?: Tier;
}

/** 阅读线在视口高度的这个比例处。 */
const READING_LINE = 0.3;
/** 跳转后页面停住这么久（毫秒），才算滚到位。 */
const SETTLE_MS = 300;

/**
 * 当前读到哪一项：顶端已经越过阅读线的最后一项。
 * 点目录跳转后，被点的标题停在页面顶端，后面一两项可能也在阅读线以上（页尾的几项则可能根本滚不到顶端），
 * 所以跳转后先固定高亮被点的那一项，等读者自己再滚动，才重新按阅读线算。
 */
function useActiveId(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const location = useLocation();
  const key = ids.join('|');
  useEffect(() => {
    let frame = 0;
    let timer = 0;
    const hash = decodeURIComponent(location.hash.replace(/^#/, ''));
    let pinned: string | null = ids.includes(hash) ? hash : null;
    /** 跳转滚到位时，被点的那一项离视口顶端多远；还在滚时是 null。 */
    let settledTop: number | null = null;
    const topOf = (id: string): number | null => document.getElementById(id)?.getBoundingClientRect().top ?? null;
    const settle = (): void => {
      if (pinned) settledTop = topOf(pinned);
    };
    const update = (): void => {
      frame = 0;
      if (pinned && settledTop !== null && Math.abs((topOf(pinned) ?? Infinity) - settledTop) > 4) pinned = null;
      if (pinned) {
        setActive(pinned);
        return;
      }
      const line = window.innerHeight * READING_LINE;
      let current: string | null = ids[0] ?? null;
      for (const id of ids) {
        const top = topOf(id);
        if (top === null) continue;
        if (top <= line) current = id;
        else break;
      }
      // 滚到底时最后一项可能永远到不了阅读线
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = ids[ids.length - 1] ?? current;
      setActive(current);
    };
    const schedule = (): void => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onScroll = (): void => {
      if (pinned && settledTop === null) {
        window.clearTimeout(timer);
        timer = window.setTimeout(settle, SETTLE_MS);
      }
      schedule();
    };
    update();
    if (pinned) timer = window.setTimeout(settle, SETTLE_MS);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
    };
    // ids 的内容由 key 代表，只在目录变了、或又跳转了一次（同一项点两次也算）时重新订阅
  }, [key, location.key]);
  return active;
}

/** 进入小节时，把小节列表滚到当前小节居中。只动列表自己的 scrollTop（scrollIntoView 会带动整页）；两栏时列表自己不滚，这里不起作用。 */
function useCenterCurrent(lessonId: string) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const list = ref.current;
    const current = list?.querySelector('.toc-lesson-current');
    if (!list || !current) return;
    const box = list.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    list.scrollTop += item.top + item.height / 2 - (box.top + list.clientHeight / 2);
  }, [lessonId]);
  return ref;
}

export function LessonSidebar({ lesson, outline }: { lesson: GraphLesson; outline: OutlineItem[] }) {
  const { graph, domains } = useContent();
  const lessonsRef = useCenterCurrent(lesson.id);
  const active = useActiveId(outline.map((item) => item.id));
  // 读到某道题时，列表里高亮它所在的「8 道题」
  let activeInList: string | null = null;
  let lastSection: string | null = null;
  for (const item of outline) {
    if (item.depth === 1) lastSection = item.id;
    if (item.id === active) activeInList = item.tier ? lastSection : item.id;
  }
  const domain = domains.get(lesson.domain);
  const siblings = (graph?.lessons ?? []).filter((l) => l.domain === lesson.domain);

  return (
    <aside className="lesson-sidebar" aria-label="目录">
      {outline.length > 0 && (
        <nav className="toc" aria-label="本节目录">
          <div className="toc-title">本节目录</div>
          <ol className="toc-list">
            {outline
              .filter((item) => !item.tier)
              .map((item) => (
                <li key={item.id} className={`toc-item toc-depth-${item.depth}${item.id === activeInList ? ' toc-active' : ''}`}>
                  <Link to={`#${item.id}`} aria-current={item.id === activeInList ? 'location' : undefined}>
                    <span className="toc-label">{typeof item.label === 'string' ? item.label : <Rich value={item.label} inert />}</span>
                  </Link>
                </li>
              ))}
          </ol>
          {/* 8 道题排成一行小圆点，颜色是难度档，省地方 */}
          <ol className="toc-problems">
            {outline
              .filter((item) => item.tier)
              .map((item, i) => (
                <li key={item.id}>
                  <Link
                    to={`#${item.id}`}
                    className={`toc-problem tier-dot-${item.tier}${item.id === active ? ' toc-problem-active' : ''}`}
                    title={typeof item.label === 'string' ? item.label : undefined}
                    aria-label={typeof item.label === 'string' ? item.label : undefined}
                    aria-current={item.id === active ? 'location' : undefined}
                  >
                    {i + 1}
                  </Link>
                </li>
              ))}
          </ol>
        </nav>
      )}
      <nav ref={lessonsRef} className="toc toc-lessons" aria-label="同领域的小节">
        <div className="toc-title">
          <Rich value={domain?.title} inert /> · {siblings.length} 节
        </div>
        <ol className="toc-list">
          {siblings.map((l) => (
            <li key={l.id} className={l.id === lesson.id ? 'toc-lesson toc-lesson-current' : 'toc-lesson'}>
              <Link to={lessonPath(l.id)} aria-current={l.id === lesson.id ? 'page' : undefined}>
                <span className="toc-level" title="层级">
                  {l.level}
                </span>
                <span className="toc-lesson-title">
                  <Rich value={l.title} inert />
                </span>
              </Link>
              <StatusBadge status={l.status} />
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
