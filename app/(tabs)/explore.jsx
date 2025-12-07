import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function Explore() {
  const [exercise, setExercise] = useState('');
  const [type, setType] = useState('');
  const [muscleGroup, setMuscleGroup] = useState('');
  const [equipment, setEquipment] = useState('');

  const handleSubmit = () => {
    const newExercise = { exercise, type, muscleGroup, equipment };
    Alert.alert('Exercise Added', JSON.stringify(newExercise, null, 2));

    setExercise('');
    setType('');
    setMuscleGroup('');
    setEquipment('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Exercise</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Exercise Name"
          placeholderTextColor="#9CA3AF"
          value={exercise}
          onChangeText={setExercise}
        />
        <TextInput
          style={styles.input}
          placeholder="Type (Strength, Cardio...)"
          placeholderTextColor="#9CA3AF"
          value={type}
          onChangeText={setType}
        />
        <TextInput
          style={styles.input}
          placeholder="Muscle Group (Chest, Legs...)"
          placeholderTextColor="#9CA3AF"
          value={muscleGroup}
          onChangeText={setMuscleGroup}
        />
        <TextInput
          style={styles.input}
          placeholder="Equipment (Dumbbell, Barbell...)"
          placeholderTextColor="#9CA3AF"
          value={equipment}
          onChangeText={setEquipment}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>+ Add Exercise</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2F7",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 25,
    color: "#1F2937",
  },

  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },

  input: {
    backgroundColor: "#F3F4F6",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    color: "#111827",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});
