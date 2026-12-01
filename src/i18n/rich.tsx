import { Fragment } from "react";

/**
 * Like `fmt()`, but placeholders can be React nodes, so translated sentences
 * keep their markup: rich("Showing {count} of {total}", { count: <strong>3</strong>, total: 15 }).
 */
export function rich(template: string, vars: Record<string, React.ReactNode>): React.ReactNode {
  const parts = template.split(/(\{\w+\})/);
  return parts.map((part, i) => {
    const m = part.match(/^\{(\w+)\}$/);
    return <Fragment key={i}>{m && m[1]! in vars ? vars[m[1]!] : part}</Fragment>;
  });
}
