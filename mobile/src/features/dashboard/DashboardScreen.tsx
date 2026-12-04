import { StyleSheet, Text, View } from 'react-native';
import { WeeklyChart } from './WeeklyChart';
import { Avatar } from '../../components/data-display/Avatar';
import { Metrics, type SummaryMetric } from '../../components/data-display/Metrics';
import { Heading } from '../../components/layout/Heading';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import { displayDate } from '../../domain/formatters';
import { isStockAtRisk } from '../../domain/inventory';
import { profiles, type Screen } from '../../domain/profiles';
import { isOpen } from '../../domain/recipes';
import type { Recipe, Records, User } from '../../domain/types';
import { PrescriptionTable } from '../prescriptions/PrescriptionTable';
import { useLayout } from '../../hooks/useLayout';
import { layout, typography } from '../../theme/styles';
import { color, font } from '../../theme/tokens';

export function DashboardScreen({ user, data, go, onOpen }: {
  user: User; data: Records; go: (screen: Screen) => void; onOpen: (recipe: Recipe) => void;
}) {
  const { desktop } = useLayout();
  const doctor = user.perfil === 'medico';
  const profile = profiles[user.perfil];
  const waiting = data.receitas.filter(isOpen).length;
  const fulfilled = data.receitas.filter(recipe => recipe.status === 'RETIRADA').length;
  const rate = data.receitas.length ? Math.round(fulfilled / data.receitas.length * 100) : 0;
  const low = data.medicamentos.filter(item => isStockAtRisk(item.estoque)).sort((a, b) => a.estoque - b.estoque);
  const items: SummaryMetric[] = doctor ? [
    { label: 'Minhas receitas', value: data.receitas.length, icon: 'prescription', note: 'Total registrado no consultório' },
    { label: 'Receitas dispensadas', value: fulfilled, icon: 'shield', note: `${rate}% atendidas do total emitido` },
    { label: 'Aguardando retirada', value: waiting, icon: 'clock', note: 'Acompanhe as receitas em aberto' },
    { label: 'Pacientes cadastrados', value: data.pacientes.length, icon: 'users', note: 'Cuidado conectado em um só lugar' },
  ] : [
    { label: 'Aguardando retirada', value: waiting, icon: 'clock', note: 'Receitas disponíveis para atendimento' },
    { label: 'Retiradas registradas', value: data.retiradas.length, icon: 'shield', note: 'Entregas realizadas na plataforma' },
    { label: 'Estoque em atenção', value: low.length, icon: 'alert', note: 'Confira os saldos até 10 unidades' },
    { label: 'Medicamentos', value: data.medicamentos.length, icon: 'box', note: 'Catálogo disponível para dispensação' },
  ];
  const name = user.nome.replace(/^Dra?\.?\s+/i, '').split(' ')[0];
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const openPrimary = () => go(doctor ? 'receita' : 'dispensar');
  return <>
    <Heading title={`${greet}, ${name} ☀`} subtitle={doctor ? 'Seu consultório conectado ao cuidado de cada paciente.'
      : 'Sua farmácia pronta para o próximo atendimento.'}
      action={<View style={layout.row}>{desktop && <View style={layout.row}><Icon name="calendar" size={15} tint={color.muted} />
        <Text style={typography.muted}>{new Date().toLocaleDateString('pt-BR', { dateStyle: 'long' })}</Text></View>}
        <Button label={profile.primaryLabel} primary icon={doctor ? 'plus' : 'pill'} onPress={openPrimary} />
      </View>} />
    <Metrics items={items} />
    <View style={[styles.dashboard, desktop && styles.dashboardWide]}>
      <View style={[styles.main, desktop && styles.mainWide]}>
        <WeeklyChart data={data} />
        <Card style={styles.section}>
          <View style={[layout.between, styles.sectionHead]}><View style={layout.fill}><Text style={typography.sectionTitle}>Receitas recentes</Text>
            <Text style={typography.muted}>Acompanhe cada etapa do cuidado.</Text></View>
            <Button label="Ver todas" icon="arrow" onPress={() => go('historico')} /></View>
          <PrescriptionTable rows={data.receitas.slice(0, 5)} compact onOpen={onOpen}
            footer={<View style={layout.between}><Text style={typography.muted}>Mostrando {Math.min(data.receitas.length, 5)} de {data.receitas.length} receitas</Text>
              <Icon name="shield" size={15} tint={color.muted} /></View>} />
        </Card>
      </View>
      <View style={[styles.aside, desktop && styles.asideWide]}>
        <View style={[styles.quick, desktop && styles.quickWide]}>
          <View pointerEvents="none" style={[styles.quickRing, styles.quickRingOuter]} />
          <View pointerEvents="none" style={styles.quickRing} />
          <View style={styles.quickIcon}><Icon name={doctor ? 'prescription' : 'pill'} size={22} tint="white" /></View>
          <Text style={styles.quickTitle}>{doctor ? 'O próximo cuidado começa aqui.' : 'Da receita à entrega.\nCom você em cada etapa.'}</Text>
          <Text style={styles.quickText}>{doctor ? 'Emita uma receita e conecte seu paciente ao tratamento.'
            : 'Consulte o código da receita, confira os itens e registre a dispensação.'}</Text>
          <Button label={profile.primaryLabel} icon="arrow" onPress={openPrimary} />
        </View>
        <Card>
          <View style={layout.between}><Text style={[typography.sectionTitle, layout.fill]}>{doctor ? 'Pessoas no centro do cuidado' : 'Fique de olho no estoque'}</Text>
            <Icon name={doctor ? 'users' : 'alert'} size={19} tint={doctor ? color.blue : color.amber} /></View>
          {doctor ? <Text style={typography.muted}>{data.pacientes.length} paciente(s) cadastrado(s)</Text> :
            low.length ? low.slice(0, 3).map(item => <View key={item.id} style={layout.between}>
              <View style={layout.fill}><Text style={typography.text}>{item.nome}</Text><Text style={typography.muted}>{item.dosagem}</Text></View>
              <Text style={[typography.muted, { color: color.amber }]}>{item.estoque} un.</Text>
            </View>) : <Text style={typography.muted}>Todos os medicamentos com estoque regular.</Text>}
          <Button label={doctor ? 'Gerenciar pacientes' : 'Gerenciar estoque'} icon="arrow" onPress={() => go(doctor ? 'pacientes' : 'estoque')} />
        </Card>
        <Card><View style={layout.between}><Text style={typography.sectionTitle}>Últimas movimentações</Text><Icon name="history" size={16} /></View>
          {!data.retiradas.length && <Text style={typography.muted}>As retiradas registradas aparecerão aqui.</Text>}
          {data.retiradas.slice(0, 3).map(item => <View key={item.id} style={layout.row}>
            <Avatar name={item.paciente_nome || 'Paciente'} id={item.id} />
            <View style={layout.fill}><Text style={typography.text}>Retirada registrada</Text>
              <Text style={typography.muted}>{item.paciente_nome || 'Paciente'} · {item.quantidade} un.</Text>
              <Text style={typography.muted}>{displayDate(item.data_retirada)}</Text></View>
          </View>)}
        </Card>
      </View>
    </View>
  </>;
}

const styles = StyleSheet.create({
  dashboard: { gap: 18 },
  dashboardWide: { flexDirection: 'row', alignItems: 'flex-start', gap: 22 },
  main: { minWidth: 0, gap: 18 },
  mainWide: { flexGrow: 1, flexBasis: 0 },
  aside: { gap: 18 },
  asideWide: { width: 290 },
  section: { padding: 0, overflow: 'hidden' },
  sectionHead: { padding: 17 },
  quick: { padding: 22, borderRadius: 11, backgroundColor: '#0753c5', gap: 12, overflow: 'hidden' },
  quickRing: { position: 'absolute', top: -78, right: -56, width: 212, height: 212, borderRadius: 106,
    borderColor: '#ffffff12', borderWidth: 1 },
  quickRingOuter: { top: -94, right: -77, width: 264, height: 264, borderRadius: 132 },
  quickWide: { minHeight: 246, justifyContent: 'space-between' },
  quickIcon: { width: 44, height: 44, borderRadius: 10, backgroundColor: '#ffffff26', alignItems: 'center', justifyContent: 'center' },
  quickTitle: { fontFamily: font.heading, color: color.white, fontSize: 20, lineHeight: 26 },
  quickText: { color: '#cce1ff', fontFamily: font.body, fontSize: 12, lineHeight: 18 },
});
