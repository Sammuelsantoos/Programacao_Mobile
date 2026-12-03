import type { ComponentProps } from 'react';
import { Field } from './Field';

type Props = Pick<ComponentProps<typeof Field>, 'hiddenLabel' | 'startIcon' | 'value' | 'editable' | 'onSubmitEditing'>
  & { onChangeText: (value: string) => void };

export function PrescriptionCodeField({ onChangeText, ...props }: Props) {
  return <Field {...props} label="Código de retirada" placeholder="Ex.: X7K2M9" autoCapitalize="characters"
    maxLength={6} autoCorrect={false} onChangeText={value => onChangeText(value.toUpperCase())} />;
}
