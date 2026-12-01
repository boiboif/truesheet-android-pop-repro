import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Search() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.search, { paddingTop: insets.top + 10 }]}>
      <Text style={styles.title}>Search</Text>
      <Button title="Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  search: { flex: 1, backgroundColor: '#FFD786', paddingHorizontal: 12, gap: 6 },
  title: { fontSize: 18, fontWeight: '700' },
});
