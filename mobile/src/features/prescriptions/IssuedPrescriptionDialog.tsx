import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Heading } from '../../components/layout/Heading';
import { Sheet } from '../../components/layout/Sheet';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ErrorText } from '../../components/ui/ErrorText';
import { useOperation } from '../../hooks/useOperation';
import { color } from '../../theme/tokens';

export function IssuedPrescriptionDialog({ code, onClose, onOpen }: { code: string; onClose: () => void; onOpen: () => void }) {
  const { busy, error, run } = useOperation();
  const [copied, setCopied] = useState(false);
  return <Sheet title="Receita emitida" onClose={onClose}>
    <Card>
      <Heading title="Receita pronta para retirada" subtitle="Compartilhe o código de retirada com o paciente." />
      <Text selectable style={styles.code}>{code}</Text>
      <ErrorText error={error} />
      <Button label={copied ? 'Código copiado' : 'Copiar código'} icon="prescription" primary busy={busy}
        onPress={() => { void run(async () => { await Clipboard.setStringAsync(code); setCopied(true); }); }} />
      <Button label="Ver receita" icon="prescription" onPress={onOpen} />
    </Card>
  </Sheet>;
}

const styles = StyleSheet.create({
  code: { fontSize: 30, fontWeight: '800', letterSpacing: 4, color: color.blue, textAlign: 'center', padding: 12 },
});
