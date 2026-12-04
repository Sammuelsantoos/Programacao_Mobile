import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AuthFooter, AuthLayout, AuthLink } from './AuthLayout';
import { Field } from '../../components/forms/Field';
import { Heading } from '../../components/layout/Heading';
import { Button } from '../../components/ui/Button';
import { ErrorText } from '../../components/ui/ErrorText';
import { Icon } from '../../components/ui/Icon';
import { profiles, type Role } from '../../domain/profiles';
import type { Session } from '../../domain/types';
import { useOperation } from '../../hooks/useOperation';
import { apiFor } from '../../services/api';
import { layout, typography } from '../../theme/styles';
import { color } from '../../theme/tokens';

export function AuthScreen({ onEnter, onConsult, role, register, onRegister, onRole }: {
  onEnter: (session: Session) => void; onConsult: () => void; role: Role;
  register: boolean; onRegister: (value: boolean) => void; onRole: (role: Role) => void;
}) {
  const [name, setName] = useState('');
  const [professionalId, setProfessionalId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const { run, busy, error } = useOperation();
  const profile = profiles[role];
  const title = register ? 'Faça parte dessa conexão.' : 'Que bom ter você aqui.';

  async function submit() {
    const credentials = { email: email.trim().toLowerCase(), senha: password };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.email) || !password) {
      throw new Error('Informe seu e-mail profissional e sua senha.');
    }
    const api = apiFor();
    if (register) {
      if (name.trim().length < 3 || professionalId.trim().length < 2 || password.length < 6) {
        throw new Error('Informe seu nome, registro profissional e uma senha de pelo menos 6 caracteres.');
      }
      await api.register({ ...credentials, nome: name.trim(), [profile.registrationField]: professionalId.trim() }, role);
      onRegister(false);
    }
    onEnter(await api.login(credentials, role));
  }

  return <AuthLayout role={role} onHome={() => onRegister(false)}>
    <Text style={[typography.eyebrow, { color: '#697e99' }]}>{register ? 'CADASTRO PROFISSIONAL' : 'ACESSO PROFISSIONAL'}</Text>
    <Heading title={title} subtitle={register ? 'Escolha seu perfil e cadastre suas credenciais profissionais.'
      : 'Selecione seu perfil para acessar seu espaço de trabalho.'} />
    <View style={styles.roles}>
      {(['medico', 'farmaceutico'] as const).map(option => <Button key={option}
        label={profiles[option].shortLabel} icon={option === 'medico' ? 'stethoscope' : 'pill'}
        accessibilityState={{ selected: role === option }} style={role === option ? styles.roleActive : styles.role}
        disabled={busy} onPress={() => { onRole(option); setProfessionalId(''); }} />)}
    </View>
    <View style={layout.row}><Icon name={role === 'medico' ? 'prescription' : 'pill'} size={15} />
      <Text style={[typography.muted, layout.fill]}>{role === 'medico'
        ? 'Pacientes, emissão de receitas e acompanhamento das suas prescrições.'
        : 'Consulta de receitas, dispensação de medicamentos e gestão de estoque.'}</Text>
    </View>
    <View style={styles.authFields}>
      {register && <>
        <Field label="Nome completo" autoComplete="name" value={name} onChangeText={setName} />
        <Field label={`Registro profissional (${profile.registration}/UF)`} autoCapitalize="characters"
          value={professionalId} onChangeText={setProfessionalId} placeholder="123456/SP" />
      </>}
      <Field label="E-mail profissional" placeholder="voce@exemplo.com.br" value={email} onChangeText={setEmail}
        autoCapitalize="none" autoComplete="email" keyboardType="email-address" />
      <Field label="Senha de acesso" value={password} onChangeText={setPassword}
        placeholder={register ? 'No mínimo 6 caracteres' : 'Digite sua senha'}
        secureTextEntry={!visible} autoComplete={register ? 'new-password' : 'current-password'}
        onSubmitEditing={() => { void run(submit); }}
        end={{ label: visible ? 'Ocultar senha' : 'Mostrar senha', icon: 'eye', onPress: () => setVisible(!visible) }} />
      <ErrorText error={error} />
      <Button primary busy={busy} icon={register ? 'plus' : 'lock'} label={register ? `Criar conta de ${profile.shortLabel.toLowerCase()}` : role === 'medico' ? 'Acessar consultório' : 'Acessar farmácia'}
        onPress={() => { void run(submit); }} />
    </View>
    <AuthFooter>
      <AuthLink label={register ? 'Já tem uma conta? Entrar' : 'Primeiro acesso? Criar conta profissional'}
        onPress={() => { if (!busy) { onRegister(!register); setPassword(''); setVisible(false); } }} />
      <AuthLink label="Consultar uma receita por código →" onPress={() => { if (!busy) onConsult(); }} />
    </AuthFooter>
  </AuthLayout>;
}

const styles = StyleSheet.create({
  roles: { flexDirection: 'row', gap: 4, backgroundColor: '#f0f4fa', padding: 4, borderRadius: 9 },
  role: { flex: 1, backgroundColor: 'transparent', borderColor: 'transparent', paddingHorizontal: 7, minHeight: 42 },
  roleActive: { flex: 1, backgroundColor: color.white, borderColor: '#e4eaf5', paddingHorizontal: 7, minHeight: 42 },
  authFields: { gap: 16 },
});
