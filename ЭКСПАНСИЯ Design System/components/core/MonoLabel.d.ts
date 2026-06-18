import * as React from 'react';

export interface MonoLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Show the leading accent tick. @default true */
  tick?: boolean;
  children?: React.ReactNode;
}

export function MonoLabel(props: MonoLabelProps): JSX.Element;
