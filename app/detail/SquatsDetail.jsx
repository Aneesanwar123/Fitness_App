import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function SquatsDetail() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Squats</Text>

      <Image
        source={require('./Squats.jpg')}
        style={styles.image}
        resizeMode="cover"
      />

      <Text style={styles.description}>
        Squats are a lower body exercise that primarily targets the quadriceps,
        hamstrings, and glutes. It also engages the core for stability and
        promotes strength, balance, and flexibility.{"\n\n"}
        Squats are a lower body exercise that primarily targets the quadriceps,
        hamstrings, and glutes. It also engages the core for stability and
        promotes strength, balance, and flexibility.{"\n\n"}
        Squats are a lower body exercise that primarily targets the quadriceps,
        hamstrings, and glutes. It also engages the core for stability and
        promotes strength, balance, and flexibility.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 15,
    textAlign: 'center',
  },

  image: {
    width: '100%',
    height: 350,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginBottom: 20,
  },

  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    textAlign: 'left',
    marginBottom: 30,
  },
});
