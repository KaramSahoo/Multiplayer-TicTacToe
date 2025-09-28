// screens/DifficultyScreen.js
<<<<<<< Updated upstream:screens/DifficultyScreen.js
import React, { useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
=======
import React, { useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { DifficultyContext } from "../context/DifficultyContext"; // Import the context
>>>>>>> Stashed changes:screens/DifficultySettings.js

export default function DifficultyScreen({ navigation }) {
  const { selectedDifficulty, setSelectedDifficulty } =
    useContext(DifficultyContext); // Access context

  const handleSelectDifficulty = (difficulty) => {
    setSelectedDifficulty(difficulty); // Set difficulty globally
    // navigation.navigate("GameScreen"); // Navigate to GameScreen after selecting difficulty
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          selectedDifficulty === "Easy" && styles.selectedButton,
        ]}
        onPress={() => handleSelectDifficulty("Easy")}
      >
        <Text style={styles.buttonText}>Easy</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.button,
          selectedDifficulty === "Medium" && styles.selectedButton,
        ]}
        onPress={() => handleSelectDifficulty("Medium")}
      >
        <Text style={styles.buttonText}>Medium</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.button,
          selectedDifficulty === "Hard" && styles.selectedButton,
        ]}
        onPress={() => handleSelectDifficulty("Hard")}
      >
        <Text style={styles.buttonText}>Hard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  button: {
    backgroundColor: "#2196F3", // Default button color
    padding: 15,
    marginVertical: 10,
    borderRadius: 5,
    width: "80%",
    alignItems: "center",
  },
  selectedButton: {
    backgroundColor: "#FF9800", // Color for selected button (change as needed)
  },
  buttonText: {
    color: "white",
    fontSize: 18,
  },
});
