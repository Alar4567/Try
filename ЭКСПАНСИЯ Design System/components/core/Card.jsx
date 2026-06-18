import React from 'react';

/** Brutalist surface card. `hard` adds the offset shadow; `interactive` lifts on hover. */
export function Card({ variant = 'hard', interactive = false, as: Tag = 'div', className = '', children, ...rest }) {
  const cls = [
    'exp-card',
    variant === 'flat' ? 'exp-card--flat' : '',
    variant === 'hard' ? 'exp-card--hard' : '',
    interactive ? 'exp-card--interactive' : '',
    className,
  ].filter(Boolean).join(' ');
  return <Tag className={cls} {...rest}>{children}</Tag>;
}
