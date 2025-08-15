import { StyleSheet, Text } from 'react-native';

export default function Title({ children, tipo = 'h1' }) {
  const estilo = tipo === 'h1' ? styles.h1 : styles.h2;

  return (
    <Text style={estilo}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  h1: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 12,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
