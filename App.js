import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import StartScreen from "./screens/StartScreen";
import GameScreen from "./screens/GameScreen";
import DifficultyScreen from "./screens/DifficultyScreen";
import PastGamesScreen from "./screens/PastGamesScreen";

import { DifficultyProvider } from "./context/DifficultyContext.js";

const Stack = createStackNavigator();

export default function App() {
  return (
    <DifficultyProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="StartScreen">
          <Stack.Screen
            name="StartScreen"
            component={StartScreen}
            options={{ title: "Tic Tac Toe" }}
          />
          <Stack.Screen name="GameScreen" component={GameScreen} />
          <Stack.Screen name="DifficultyScreen" component={DifficultyScreen} />
          <Stack.Screen name="PastGamesScreen" component={PastGamesScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </DifficultyProvider>
  );
}
