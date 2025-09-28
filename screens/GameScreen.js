import React, { useState, useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { NativeModules } from "react-native";
import { DifficultyContext } from "../context/DifficultyContext";

const { GameModule } = NativeModules;

export default function GameScreen() {
  const [board, setBoard] = useState(Array(9).fill(null)); // 1D array for simplicity
  const [isXTurn, setIsXTurn] = useState(true);

  const { selectedDifficulty } = useContext(DifficultyContext); // Access selected difficulty

  const handlePress = async (index) => {
    if (board[index] === null && isXTurn) {
      // X's turn
      const newBoard = [...board];
      newBoard[index] = "X";
      setBoard(newBoard);
      setIsXTurn(false); // Switch to O's turn

      // Check if X won after this move
      await checkForWinner(newBoard);

      // Call generateMove for O's turn using the Kotlin module
      try {
        const board2D = convertTo2DArray(newBoard); // Convert 1D board to 2D array for Kotlin input
        const result = await GameModule.generateMove(
          board2D,
          selectedDifficulty
        ); // Call Kotlin method with difficulty

        if (result[0] !== -1 && result[1] !== -1) {
          // Update board with O's move if valid move is returned
          const oIndex = result[0] * 3 + result[1]; // Convert back to 1D index
          newBoard[oIndex] = "O";
          setBoard(newBoard);

          // Check if O won after this move
          await checkForWinner(newBoard);
        }

        setIsXTurn(true); // Switch back to X's turn after O has moved
      } catch (error) {
        console.error("Error generating O's move:", error);
      }
    }
  };

  const checkForWinner = async (currentBoard) => {
    try {
      const board2D = convertTo2DArray(currentBoard); // Convert board to 2D array for Kotlin input
      const winner = await GameModule.checkWinner(board2D); // Call Kotlin method to check winner

      if (winner === "X" || winner === "O") {
        Alert.alert(`${winner} wins!`);
        resetGame(); // Reset the game or take any other action when someone wins
      } else if (!currentBoard.includes(null)) {
        Alert.alert("It's a draw!");
        resetGame(); // Reset the game in case of a draw
      }
    } catch (error) {
      console.error("Error checking winner:", error);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null)); // Reset the board state
    setIsXTurn(true); // Reset turn to X
  };

  // Helper function to convert a 1D array into a 2D array for passing to Kotlin
  const convertTo2DArray = (board) => {
    return [
      [board[0], board[1], board[2]],
      [board[3], board[4], board[5]],
      [board[6], board[7], board[8]],
    ];
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {board.map((value, index) => (
          <TouchableOpacity
            key={index}
            style={styles.cell}
            onPress={() => handlePress(index)}
          >
            <Text style={styles.cellText}>{value}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  grid: { width: 300, height: 300, flexDirection: "row", flexWrap: "wrap" },
  cell: {
    width: "33.33%",
    height: "33.33%",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  cellText: { fontSize: 32 },
});
