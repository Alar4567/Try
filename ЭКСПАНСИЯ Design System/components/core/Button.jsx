import React from 'react';

/** EXPANSIA button. Brutalist: hard border, square-ish radius, collapsing hard shadow on the accent CTA. */
export function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  as,
  className = '',
  children,
  ...rest
}) {
  const Tag = as || (rest.href ? 'a' : 'button');
  const cls = [
    'exp-btn',
    `exp-btn--${variant}`,
    `exp-btn--${size}`,
    block ? 'exp-btn--block' : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <Tag className={cls} {...rest}>{children}</Tag>
  );
}
