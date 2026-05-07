import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SucessoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successCircle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.title}>Cartão criado com sucesso!</Text>
        <Text style={styles.subtitle}>Seu cartão de visita digital está pronto. Compartilhe com a galera!</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.replace('/')}>
        <Text style={styles.buttonText}>Criar outro cartão</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7FB', padding: 24 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  successCircle: {
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 34,
    borderWidth: 18,
    borderColor: 'rgba(16,185,129,0.16)',
  },
  check: { color: '#FFF', fontSize: 68, fontWeight: '900' },
  title: { fontSize: 25, fontWeight: '900', color: '#252338', textAlign: 'center', marginBottom: 14 },
  subtitle: { color: '#777', textAlign: 'center', fontSize: 15, lineHeight: 23, maxWidth: 280 },
  button: { backgroundColor: '#6C63FF', paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  buttonText: { color: '#FFF', fontWeight: '800', fontSize: 16 },
});
