// 证明块（内容里的 :::proof）：把整个证明框起来。
// 完整的证明末尾的结束方框 □ 由编译器放进最后一段；只给思路的（data-kind="sketch"）没有方框。

import type { ReactNode } from 'react';

export function ProofBlock(props: { 'data-kind'?: string; children?: ReactNode }) {
  const sketch = props['data-kind'] === 'sketch';
  return <div className={sketch ? 'proof-box proof-sketch' : 'proof-box'}>{props.children}</div>;
}
