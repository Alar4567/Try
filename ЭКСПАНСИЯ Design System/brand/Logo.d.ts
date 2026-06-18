import * as React from 'react';

/**
 * Wordmark: ЭКСПАНСИЯ (ru) with the signature doubled-И "expansion echo" (a nod
 * to ИИ), or EXPANSIA AI (en) where the symmetric "IA" tail is mirrored across an
 * orange axis to read as the "AI" descriptor.
 * Body letters follow --text-strong, so the mark inverts automatically inside .exp-dark.
 *
 * @startingPoint section="Brand" subtitle="Wordmark — ЭКСПАНСИЯ / EXPANSIA AI" viewport="700x200"
 */
export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Script: 'ru' → ЭКСПАНСИЯ, 'en' → EXPANSIA AI. @default 'ru' */
  lang?: 'ru' | 'en';
  /** Font size in px (number) or any CSS length string. @default 40 */
  size?: number | string;
  /** Override the accent echo color. @default var(--orange-500) */
  accent?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * EXPANSIA wordmark with the signature doubled-И "expansion echo" (a nod to ИИ).
 * Colour follows --text-strong, so it inverts automatically inside .exp-dark.
 */
export function Logo(props: LogoProps): JSX.Element;
