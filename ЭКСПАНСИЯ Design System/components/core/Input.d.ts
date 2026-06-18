import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Optional mono label rendered above the field. */
  label?: React.ReactNode;
  /** Error state — red border + red focus shadow. @default false */
  invalid?: boolean;
  /** Helper / error text below the field. */
  hint?: React.ReactNode;
}

export function Input(props: InputProps): JSX.Element;
