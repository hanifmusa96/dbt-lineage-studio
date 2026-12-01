import { Fragment } from 'react';

export function findMatches(text: string, query: string): { start: number; end: number }[] {
  if (!query) return [];
  const pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'giu');
  return Array.from(text.matchAll(pattern), (match) => ({ start: match.index, end: match.index + match[0].length }));
}

export function HighlightText({ text, matches, activeIndex }: {
  text: string;
  matches: { start: number; end: number }[];
  activeIndex?: number;
}) {
  let end = 0;
  const parts = matches.map((match, index) => {
    const before = text.slice(end, match.start);
    end = match.end;
    return <Fragment key={match.start}>{before}<mark className={index === activeIndex ? 'search-match-active' : undefined}
      data-search-active={index === activeIndex ? 'true' : undefined}>{text.slice(match.start, match.end)}</mark></Fragment>;
  });
  return <>{parts}{text.slice(end)}</>;
}
