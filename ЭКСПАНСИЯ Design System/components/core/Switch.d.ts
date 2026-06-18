import * as React from 'react';

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Optional trailing label. */
  label?: React.ReactNode;
}

export function Switch(props: SwitchProps): JSX.Element;
