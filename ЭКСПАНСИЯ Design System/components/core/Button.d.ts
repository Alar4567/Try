import * as React from 'react';

/**
 * Primary action control.
 * @startingPoint section="Core" subtitle="Buttons — accent / primary / secondary / ghost" viewport="700x160"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default 'primary' */
  variant?: 'accent' | 'primary' | 'secondary' | 'ghost';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Full-width. @default false */
  block?: boolean;
  /** Render as a different element/component (e.g. 'a'). */
  as?: any;
  href?: string;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
