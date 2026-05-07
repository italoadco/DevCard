import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type CardColor = 'azul' | 'verde' | 'roxo';
type PreviewParams = {
  nome: string;
  cargo: string;
  empresa?: string;
  anos: string;
  tecnologia: string;
  cor: CardColor;
};

function getCardColor(cor?: string) {
  switch (cor) {
    case 'verde':
      return '#10B981';
    case 'roxo':
      return '#6C63FF';
    case 'azul':
    default:
      return '#3B82F6';
  }
}

function getNivel(anosTexto?: string) {
  const anos = Number(String(anosTexto ?? '0').replace(',', '.'));

  if (anos >= 6) return { texto: 'Sênior', cor: '#D4A017' };
  if (anos >= 3) return { texto: 'Pleno', cor: '#3B82F6' };
  return { texto: 'Júnior', cor: '#9CA3AF' };
}

export default function PreviewScreen() {
  const { nome, cargo, empresa, anos, tecnologia, cor } = useLocalSearchParams<PreviewParams>();
  const cardColor = getCardColor(cor);
  const nivel = getNivel(anos);
  const primeiraLetra = nome?.trim()?.charAt(0)?.toUpperCase() || '?';
  const empresaTexto = empresa?.trim() ? ` • ${empresa}` : '';

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Seu Cartão</Text>

      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <View style={styles.circleOne} />
        <View style={styles.circleTwo} />

        <View style={styles.avatar}>
          <Text style={[styles.avatarText, { color: cardColor }]}>{primeiraLetra}</Text>
        </View>

        <Text style={styles.name}>{nome}</Text>
        <Text style={styles.role}>{cargo}{empresaTexto}</Text>

        <View style={styles.divider} />

        <Text style={styles.specialistLabel}>Especialista em</Text>
        <Text style={styles.tech}>{tecnologia}</Text>

        <View style={[styles.badge, { backgroundColor: nivel.cor }]}>
          <Text style={styles.badgeText}>{nivel.texto}</Text>
        </View>

        <Text style={styles.years}>{anos} anos de experiência</Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.outlineButton} onPress={() => router.back()}>
          <Text style={styles.outlineText}>Editar dados</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => router.replace('/sucesso')}>
          <Text style={styles.buttonText}>Finalizar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7FB', padding: 24 },
  title: { fontSize: 28, fontWeight: '800', color: '#252338', marginTop: 12, marginBottom: 30 },
  card: {
    borderRadius: 26,
    minHeight: 390,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  },
  circleOne: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.12)', right: -28, top: -26 },
  circleTwo: { position: 'absolute', width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255,255,255,0.10)', right: 22, top: 38 },
  avatar: { width: 92, height: 92, borderRadius: 46, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', marginBottom: 22 },
  avatarText: { fontSize: 38, fontWeight: '900' },
  name: { color: '#FFF', fontSize: 28, fontWeight: '900', textAlign: 'center' },
  role: { color: 'rgba(255,255,255,0.86)', fontSize: 14, marginTop: 7, textAlign: 'center' },
  divider: { width: '78%', height: 1, backgroundColor: 'rgba(255,255,255,0.25)', marginVertical: 24 },
  specialistLabel: { color: 'rgba(255,255,255,0.76)', fontSize: 14 },
  tech: { color: '#FFF', fontSize: 20, fontWeight: '800', marginTop: 6 },
  badge: { marginTop: 22, borderRadius: 22, paddingHorizontal: 22, paddingVertical: 9 },
  badgeText: { color: '#FFF', fontWeight: '900' },
  years: { color: 'rgba(255,255,255,0.82)', marginTop: 18, fontSize: 13 },
  buttons: { marginTop: 34, gap: 14 },
  outlineButton: { borderWidth: 2, borderColor: '#6C63FF', paddingVertical: 17, borderRadius: 12, alignItems: 'center', backgroundColor: '#FFF' },
  outlineText: { color: '#6C63FF', fontWeight: '800' },
  button: { backgroundColor: '#6C63FF', paddingVertical: 18, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: '800', fontSize: 16 },
});
