import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BenchPressDetail = ()=> {
  return (
    <View style={styles.container}>
      <Text>Bench Press</Text>
      <Text>
        Bench Press is a strength exercise that targets the chest muscles using a barbell.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  description: { fontSize: 18, color: '#555', textAlign: 'center' },
});
