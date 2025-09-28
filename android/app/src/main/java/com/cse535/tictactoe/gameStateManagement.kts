class TicTacToeManager {

    // The game board represented as a 3x3 array of strings (""/"x"/"o")
    private val board: Array<Array<String>> = Array(3) { Array(3) { "" } }

    // Current state of the game: "InProgress", "Won", "Lost", "Tie"
    private var gameState: String = "InProgress"

    /**
     * Resets the game state and starts a new game.
     */
    fun resetState() {
        for (i in board.indices) {
            for (j in board[i].indices) {
                board[i][j] = ""
            }
        }
        gameState = "InProgress"
    }

    /**
     * Makes a move at the specified coordinates.
     *
     * @param x The row index (0-based).
     * @param y The column index (0-based).
     * @throws IllegalArgumentException If the cell is already occupied.
     */
    fun makeMove(x: Int, y: Int) {
        if (board[x][y].isEmpty()) {
            board[x][y] = "x"
            updateGameState()
        } else {
            throw IllegalArgumentException("Cell is already occupied")
        }
    }

    /**
     * Returns the current game state.
     *
     * @return A string representing the game state: "InProgress", "Won", "Lost", or "Tie".
     */
    fun getGameState(): String {
        return gameState
    }

    /**
     * Makes a move for the AI player.
     *
     * Calls a mock function that provides the AI move, updates the game state,
     * and returns the coordinates of the AI's move.
     *
     * @return An array containing the x (row) and y (column) indices of the AI's move.
     * @throws IllegalStateException If there are no empty cells left.
     */
    fun makeAIMove(): IntArray {
        val (x, y) = getAIMove()
        board[x][y] = "o"
        updateGameState()
        return intArrayOf(x, y)
    }

    // Mock function to simulate AI move selection
    private fun getAIMove(): Pair<Int, Int> {
        for (i in board.indices) {
            for (j in board[i].indices) {
                if (board[i][j].isEmpty()) {
                    return Pair(i, j)
                }
            }
        }
        throw IllegalStateException("No empty cells left")
    }

    // Updates the game state after each move
    private fun updateGameState() {
        when {
            checkWin("x") -> gameState = "Won"
            checkWin("o") -> gameState = "Lost"
            isBoardFull() -> gameState = "Tie"
            else -> gameState = "InProgress"
        }
    }

    // Checks if the specified player has won the game
    private fun checkWin(player: String): Boolean {
        val winPatterns = listOf(
            // Rows
            listOf(Pair(0, 0), Pair(0, 1), Pair(0, 2)),
            listOf(Pair(1, 0), Pair(1, 1), Pair(1, 2)),
            listOf(Pair(2, 0), Pair(2, 1), Pair(2, 2)),
            // Columns
            listOf(Pair(0, 0), Pair(1, 0), Pair(2, 0)),
            listOf(Pair(0, 1), Pair(1, 1), Pair(2, 1)),
            listOf(Pair(0, 2), Pair(1, 2), Pair(2, 2)),
            // Diagonals
            listOf(Pair(0, 0), Pair(1, 1), Pair(2, 2)),
            listOf(Pair(0, 2), Pair(1, 1), Pair(2, 0))
        )
        return winPatterns.any { pattern ->
            pattern.all { (i, j) -> board[i][j] == player }
        }
    }

    // Checks if the board is full
    private fun isBoardFull(): Boolean {
        return board.all { row -> row.all { cell -> cell.isNotEmpty() } }
    }
}
