// 把编译好的 hast 渲染成 React 元素；自定义元素换成对应的组件。

import { toJsxRuntime, type Components } from 'hast-util-to-jsx-runtime';
import { useMemo, type ReactNode } from 'react';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import type { Rich as RichValue } from '../../shared/content-types';
import { AnchorBlock } from '../components/AnchorBlock';
import { AnimBlock, AnimLabel } from '../components/AnimBlock';
import { ContentLink } from '../components/ContentLink';
import { MathHtml } from '../components/MathHtml';
import { ProofBlock } from '../components/ProofBlock';
import { TermRef } from '../components/TermRef';

function Plain({ children }: { children?: ReactNode }) {
  return <span>{children}</span>;
}

const components = {
  'x-math': MathHtml,
  'x-term': TermRef,
  'x-anim': AnimBlock,
  'x-anim-label': AnimLabel,
  'x-anchor': AnchorBlock,
  'x-proof': ProofBlock,
  a: ContentLink,
} as unknown as Partial<Components>;

/** 放在链接、目录这类地方时：术语不弹浮窗、链接不嵌套。 */
const inertComponents = {
  'x-math': MathHtml,
  'x-term': Plain,
  'x-anim': () => null,
  'x-anchor': Plain,
  'x-proof': Plain,
  a: Plain,
} as unknown as Partial<Components>;

export function Rich({ value, inert = false }: { value: RichValue | null | undefined; inert?: boolean }) {
  return useMemo(
    () =>
      value
        ? toJsxRuntime(value, { Fragment, jsx, jsxs, components: inert ? inertComponents : components, ignoreInvalidStyle: true })
        : null,
    [value, inert],
  );
}
