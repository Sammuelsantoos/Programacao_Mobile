import type React from 'react';
import { Sheet } from '../layout/Sheet';
import { Button } from '../ui/Button';
import { ErrorText } from '../ui/ErrorText';

type Props = React.PropsWithChildren<{
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  submitLabel: string;
  busy: boolean;
  error: string;
}>;

export function SaveDialog({ title, children, onClose, onSubmit, submitLabel, busy, error }: Props) {
  return <Sheet title={title} onClose={busy ? () => {} : onClose}>
    {children}
    <ErrorText error={error} />
    <Button primary label={submitLabel} busy={busy} onPress={onSubmit} />
  </Sheet>;
}
