import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type CardColor = 'azul' | 'verde' | 'roxo';
type Errors = Partial<Record<'nome' | 'cargo' | 'anos' | 'tecnologia' | 'cor', string>>;

const colors: { label: string; value: CardColor; hex: string }[] = [
  { label: 'Azul', value: 'azul', hex: '#3B82F6' },
  { label: 'Verde', value: 'verde', hex: '#10B981' },
  { label: 'Roxo', value: 'roxo', hex: '#6C63FF' },
];

export default function CadastroScreen() {
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [anos, setAnos] = useState('');
  const [tecnologia, setTecnologia] = useState('');
  const [cor, setCor] = useState<CardColor | ''>('');
  const [errors, setErrors] = useState<Errors>({});

  function validarFormulario() {
    const novosErros: Errors = {};
    const anosNumero = Number(anos.replace(',', '.'));

    if (nome.trim().length < 3) novosErros.nome = 'Informe o nome completo com no mínimo 3 caracteres.';
    if (!cargo.trim()) novosErros.cargo = 'Informe seu cargo.';
    if (!anos.trim() || Number.isNaN(anosNumero) || anosNumero <= 0) {
      novosErros.anos = 'Informe um número maior que 0.';
    }
    if (!tecnologia.trim()) novosErros.tecnologia = 'Informe sua tecnologia favorita.';
    if (!cor) novosErros.cor = 'Escolha uma cor para o cartão.';

    setErrors(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  function gerarCartao() {
    if (!validarFormulario()) return;

    router.push({
      pathname: '/preview',
      params: {
        nome: nome.trim(),
        cargo: cargo.trim(),
        empresa: empresa.trim(),
        anos: anos.trim(),
        tecnologia: tecnologia.trim(),
        cor,
      },
    });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboard}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Cadastro</Text>
          <Text style={styles.subtitle}>Preencha seus dados de dev</Text>

          <Field label="Nome completo" value={nome} onChangeText={setNome} error={errors.nome} placeholder="João Silva" />
          <Field label="Cargo" value={cargo} onChangeText={setCargo} error={errors.cargo} placeholder="Desenvolvedor Mobile" />
          <Field label="Empresa (opcional)" value={empresa} onChangeText={setEmpresa} placeholder="Tech Solutions" />
          <Field
            label="Anos de experiência"
            value={anos}
            onChangeText={setAnos}
            error={errors.anos}
            placeholder="4"
            keyboardType="numeric"
          />
          <Field
            label="Tecnologia favorita"
            value={tecnologia}
            onChangeText={setTecnologia}
            error={errors.tecnologia}
            placeholder="React Native"
          />

          <Text style={styles.label}>Cor do cartão</Text>
          <View style={styles.colorRow}>
            {colors.map((item) => {
              const selected = cor === item.value;
              return (
                <TouchableOpacity
                  key={item.value}
                  style={[styles.colorButton, selected && styles.colorButtonSelected]}
                  onPress={() => setCor(item.value)}
                >
                  <View style={[styles.colorDot, { backgroundColor: item.hex }]} />
                  <Text style={[styles.colorText, selected && styles.colorTextSelected]}>{item.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          {errors.cor ? <Text style={styles.errorText}>{errors.cor}</Text> : null}

          <TouchableOpacity style={styles.button} onPress={gerarCartao}>
            <Text style={styles.buttonText}>Gerar Cartão</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric';
}) {
  return (
    <View style={styles.fieldBox}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        style={[styles.input, props.error && styles.inputError]}
        value={props.value}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        keyboardType={props.keyboardType ?? 'default'}
        placeholderTextColor="#AAA"
      />
      {props.error ? <Text style={styles.errorText}>{props.error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F7FB' },
  keyboard: { flex: 1 },
  container: { padding: 24, paddingBottom: 34 },
  title: { fontSize: 32, fontWeight: '800', color: '#252338', marginTop: 10 },
  subtitle: { fontSize: 14, color: '#777', marginBottom: 22 },
  fieldBox: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '700', color: '#353545', marginBottom: 6 },
  input: {
    height: 52,
    borderRadius: 10,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E5E5EE',
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#222',
  },
  inputError: { borderColor: '#EF4444' },
  errorText: { color: '#EF4444', fontSize: 12, marginTop: 5 },
  colorRow: { flexDirection: 'row', gap: 10, marginBottom: 4 },
  colorButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    backgroundColor: '#FFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E5EE',
  },
  colorButtonSelected: { borderColor: '#6C63FF', borderWidth: 2 },
  colorDot: { width: 15, height: 15, borderRadius: 8 },
  colorText: { color: '#666', fontWeight: '600' },
  colorTextSelected: { color: '#6C63FF' },
  button: { marginTop: 32, backgroundColor: '#6C63FF', paddingVertical: 18, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: '800', fontSize: 16 },
});
