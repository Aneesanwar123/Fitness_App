import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const gymExercises = [
  { id: 1, name: "Bench Press", type: "Strength", muscleGroup: "Chest", equipment: "Barbell", screen: "BenchPressDetail" },
  { id: 2, name: "Squats", type: "Strength", muscleGroup: "Legs", equipment: "Barbell", screen: "SquatsDetail" },
  { id: 3, name: "Deadlift", type: "Strength", muscleGroup: "Back", equipment: "Barbell", screen: "DeadliftDetail" },
  { id: 4, name: "Bicep Curl", type: "Strength", muscleGroup: "Arms", equipment: "Dumbbell", screen: "BicepCurlDetail" },
  { id: 5, name: "Tricep Dips", type: "Strength", muscleGroup: "Arms", equipment: "Bodyweight", screen: "TricepDipsDetail" },
  { id: 6, name: "Pull-ups", type: "Strength", muscleGroup: "Back", equipment: "Bodyweight", screen: "PullUpsDetail" },
  { id: 7, name: "Shoulder Press", type: "Strength", muscleGroup: "Shoulders", equipment: "Dumbbell", screen: "ShoulderPressDetail" },
  { id: 8, name: "Leg Press", type: "Strength", muscleGroup: "Legs", equipment: "Machine", screen: "LegPressDetail" },
  { id: 9, name: "Plank", type: "Core", muscleGroup: "Abs", equipment: "Bodyweight", screen: "PlankDetail" },
  { id: 10, name: "Running", type: "Cardio", muscleGroup: "Full Body", equipment: "Treadmill", screen: "RunningDetail" },
];

export default function FlatListScreen() {
  const router = useRouter();

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => router.push(`/detail/${item.screen}`)}
    >
      <View style={styles.leftStrip} />

      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.detail}>💪 {item.muscleGroup}</Text>
        <Text style={styles.detail}>⚙️ {item.equipment}</Text>
        <Text style={styles.type}>{item.type}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Workout Exercises</Text>

      <FlatList
        data={gymExercises}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#eef2f5",
    paddingTop: 40,
  },

  header: {
    fontSize: 28,
    fontWeight: "700",
    paddingLeft: 20,
    marginBottom: 12,
    color: "#1E293B",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 15,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },

  leftStrip: {
    width: 8,
    height: "100%",
    backgroundColor: "#3B82F6",
    borderRadius: 10,
    marginRight: 15,
  },

  textContainer: { flex: 1 },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },

  detail: {
    fontSize: 15,
    color: "#475569",
    marginTop: 3,
  },

  type: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
    color: "#10B981",
  },
});
