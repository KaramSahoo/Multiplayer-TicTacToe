import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase(
  {
    name: 'TicTacToeDB',
    location: 'default',
  },
  () => {},
  error => {
    console.error("Error opening database: ", error);
  }
);

export const createTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS PastGames (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT,
        winner TEXT,
        difficulty TEXT
      );`
    );
  });
};

export const insertGame = (date, winner, difficulty) => {
  db.transaction(tx => {
    tx.executeSql(
      `INSERT INTO PastGames (date, winner, difficulty) VALUES (?, ?, ?);`,
      [date, winner, difficulty],
      (tx, results) => {
        console.log("Game inserted successfully");
      },
      error => {
        console.error("Error inserting game: ", error);
      }
    );
  });
};

export const getGames = (callback) => {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT * FROM PastGames;`,
      [],
      (tx, results) => {
        const rows = results.rows;
        let games = [];
        for (let i = 0; i < rows.length; i++) {
          games.push(rows.item(i));
        }
        callback(games);
      },
      error => {
        console.error("Error fetching games: ", error);
      }
    );
  });
}; 