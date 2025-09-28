// screens/StartScreen.js
import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function StartScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("GameScreen")}
      >
        <Text style={styles.buttonText}>Start Game</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("DifficultyScreen")}
      >
        <Text style={styles.buttonText}>Difficulty</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("PastGamesScreen")}
      >
        <Text style={styles.buttonText}>Past Game</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  button: {
    backgroundColor: "#4CAF50", // Change this to your desired color
    padding: 15, // Increase padding for larger button
    marginVertical: 10, // Vertical spacing between buttons
    borderRadius: 5, // Rounded corners
    width: "80%", // Button width (adjust as needed)
    alignItems: "center", // Center text inside the button
  },
  buttonText: {
    color: "white", // Text color
    fontSize: 18, // Text size
  },
});
