// PastGamesScreen.js
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const pastGames = [
  { date: '2024-10-10', time: '14:00', winner: 'X', difficulty: 'Medium' },
  // Add more past games
];

export default function PastGamesScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={pastGames}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>{item.date}</Text>
            <Text style={styles.cell}>{item.time}</Text>
            <Text style={styles.cell}>{item.winner}</Text>
            <Text style={styles.cell}>{item.difficulty}</Text>
          </View>
        )}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <Text style={styles.cell}>Date</Text>
            <Text style={styles.cell}>Time</Text>
            <Text style={styles.cell}>Winner</Text>
            <Text style={styles.cell}>Difficulty</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  row: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1 },
  header: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 2 },
  cell: { flex: 1, textAlign: 'center' },
});