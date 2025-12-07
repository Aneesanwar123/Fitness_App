import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function BenchPressDetail() {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={require('./benchpress.jpg')}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.title}>Bench Press</Text>

        <View style={styles.card}>
          <Text style={styles.description}>
            Bench Press is a resistance training exercise that primarily focuses 
            on developing the pectoralis major (chest muscles). It also engages 
            the triceps brachii and the anterior deltoids.
            
            {"\n\n"}

            It is one of the most important compound movements for building upper 
            body strength, size, and stability.

            {"\n\n"}

            Proper form is essential to avoid injuries and maximize benefits, 
            especially when lifting heavy weights.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },

  image: {
    width: '100%',
    height: 300,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2A40',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 30,
  },

  description: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
    textAlign: 'left',
  },
});
