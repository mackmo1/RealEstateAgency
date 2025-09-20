import React, { useState } from 'react';
import { Button, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { apiGet } from '../api/client';

export default function HealthScreen() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiGet<{ status: string; timestamp: number }>(
        '/api/health'
      );
      setResult(`status=${data.status}, ts=${data.timestamp}`);
    } catch (e: any) {
      setError(e.message ?? 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>PrimeProperties</Text>
        <Text style={styles.subtitle}>Health check to Web BFF</Text>
        <Button title={loading ? 'Checking…' : 'Check Health'} onPress={checkHealth} />
        {!!result && <Text style={styles.result}>{result}</Text>}
        {!!error && <Text style={styles.error}>{error}</Text>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 16 },
  result: { marginTop: 12, color: '#0a0' },
  error: { marginTop: 12, color: '#a00' },
});

