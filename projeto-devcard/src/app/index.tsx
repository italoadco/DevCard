import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>💳</Text>
        </View>
        <Text style={styles.title}>DevCard</Text>
        <Text style={styles.subtitle}>Seu cartão de visita digital de dev mobile</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={() => router.push('/cadastro')}>
          <Text style={styles.buttonText}>Criar meu cartão</Text>
        </TouchableOpacity>
        <Text style={styles.smallText}>Aplicações Móveis - Aula 7</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7FB', padding: 24 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  iconBox: {
    width: 74,
    height: 74,
    borderRadius: 20,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  icon: { fontSize: 36 },
  title: { fontSize: 48, fontWeight: '800', color: '#6C63FF', marginBottom: 12 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', lineHeight: 24, maxWidth: 280 },
  footer: { gap: 18, paddingBottom: 14 },
  button: { backgroundColor: '#6C63FF', paddingVertical: 18, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: '700', fontSize: 16 },
  smallText: { color: '#9A9A9A', textAlign: 'center', fontSize: 12 },
});
