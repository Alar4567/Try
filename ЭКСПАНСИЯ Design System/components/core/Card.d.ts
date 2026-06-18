import * as React from 'react';

/**
 * Content surface.
 * @startingPoint section="Core" subtitle="Cards — hard / flat / interactive" viewport="700x260"
 */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** `hard` = bold border + offset shadow, `flat` = hairline border, `plain` = border only. @default 'hard' */
  variant?: 'hard' | 'flat' | 'plain';
  /** Lift + grow shadow on hover. @default false */
  interactive?: boolean;
  as?: any;
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
