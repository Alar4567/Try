import React from 'react';

/**
 * EXPANSIA / EXPANSE AI wordmark.
 *
 * Cyrillic (lang="ru"): ЭКСПАНСИЯ — the penultimate И carries an offset orange
 * "expansion echo" that reads as a doubled И → a nod to ИИ (AI).
 * Latin (lang="en"): EXPANSIA AI — A and I are axially-symmetric, so the word's
 * trailing "IA", reflected across an orange axis, reads as the "AI" descriptor.
 *
 * Body letters follow --text-strong, so the mark inverts automatically inside
 * a .exp-dark container (white on ink). Only the echo / "AI" uses the accent.
 */
export function Logo({
  lang = 'ru',
  size = 40,
  accent,
  className = '',
  style = {},
  ...rest
}) {
  const isEn = lang === 'en';
  const echoColor = accent || 'var(--orange-500)';

  const root = {
    fontFamily: 'var(--font-display)',
    fontWeight: 900,
    fontSize: typeof size === 'number' ? `${size}px` : size,
    letterSpacing: 'var(--ls-tighter)',
    textTransform: 'uppercase',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    color: 'var(--text-strong)',
    display: 'inline-flex',
    alignItems: 'baseline',
    userSelect: 'none',
    ...style,
  };

  if (isEn) {
    const axis = {
      display: 'inline-block',
      width: '0.06em',
      minWidth: '2px',
      alignSelf: 'stretch',
      background: echoColor,
      margin: '0 0.17em',
    };
    const refl = { display: 'inline-block', transform: 'scaleX(-1)', color: echoColor };
    return (
      <span className={`exp-logo ${className}`} style={root} aria-label="EXPANSIA AI" {...rest}>
        EXPANS<span style={{ display: 'inline-block' }}>IA</span>
        <span aria-hidden="true" style={axis}></span>
        <span aria-hidden="true" style={refl}>IA</span>
      </span>
    );
  }

  const pair = { position: 'relative', zIndex: 1, marginLeft: '0.34em' };
  const echo = {
    position: 'absolute',
    left: '-0.34em',
    top: '-0.05em',
    color: echoColor,
    zIndex: -1,
    pointerEvents: 'none',
  };

  return (
    <span className={`exp-logo ${className}`} style={root} aria-label="ЭКСПАНСИЯ" {...rest}>
      ЭКСПАНС
      <span style={pair}>
        <span aria-hidden="true" style={echo}>И</span>
        И
      </span>
      Я
    </span>
  );
}
