package com.cse535.tictactoe

import kotlin.random.Random

fun generateMove(board: Array<Array<String>>, difficulty: String): Pair<Int, Int> {
    return if (difficulty.equals("easy", ignoreCase=true)) {
        randomMove(board)
    } 
    else if (difficulty.equals("false", ignoreCase=true)) {
        optimalMove(board)
    } 
    else{
        var rand = Random.nextInt(2)
        if(rand == 0){
            randomMove(board)
        }
        else{
            optimalMove(board)
        }
    }
}

fun randomMove(board: Array<Array<String>>): Pair<Int, Int> {
    val emptyCells = mutableListOf<Pair<Int, Int>>()
    for (i in board.indices) {
        for (j in board[i].indices) {
            if (board[i][j] == "") {
                emptyCells.add(Pair(i, j))
            }
        }
    }
    return if (emptyCells.isNotEmpty()) {
        emptyCells[Random.nextInt(emptyCells.size)]
    } else {
        Pair(-1, -1)
    }
}

fun optimalMove(board: Array<Array<String>>): Pair<Int, Int> {
    var bestScore = Int.MIN_VALUE
    var bestMove = Pair(-1, -1)

    for (i in board.indices) {
        for (j in board[i].indices) {
            if (board[i][j] == "") {
                board[i][j] = "O"
                val score = minimax(board, false)
                board[i][j] = "" 
                if (score > bestScore) {
                    bestScore = score
                    bestMove = Pair(i, j)
                }
            }
        }
    }
    return bestMove
}

fun minimax(board: Array<Array<String>>, isMaximizing: Boolean): Int {
    val winner = checkWinner(board)
    if (winner == "O") return 1
    if (winner == "X") return -1
    if (isBoardFull(board)) return 0

    return if (isMaximizing) {
        var bestScore = Int.MIN_VALUE
        for (i in board.indices) {
            for (j in board[i].indices) {
                if (board[i][j] == "") {
                    board[i][j] = "O"
                    bestScore = maxOf(bestScore, minimax(board, false))
                    board[i][j] = ""
                }
            }
        }
        bestScore
    } else {
        var bestScore = Int.MAX_VALUE
        for (i in board.indices) {
            for (j in board[i].indices) {
                if (board[i][j] == "") {
                    board[i][j] = "X"
                    bestScore = minOf(bestScore, minimax(board, true))
                    board[i][j] = ""
                }
            }
        }
        bestScore
    }
}

fun checkWinner(board: Array<Array<String>>): String {
    
    for (i in 0..2) {
        if (board[i][0] != "" && board[i][0] == board[i][1] && board[i][1] == board[i][2]) return board[i][0]
        if (board[0][i] != "" && board[0][i] == board[1][i] && board[1][i] == board[2][i]) return board[0][i]
    }
    if (board[0][0] != "" && board[0][0] == board[1][1] && board[1][1] == board[2][2]) return board[0][0]
    if (board[0][2] != "" && board[0][2] == board[1][1] && board[1][1] == board[2][0]) return board[0][2]

    return ""
}

fun isBoardFull(board: Array<Array<String>>): Boolean {
    return board.all { row -> row.all { it != "" } }
}



//Testing
// fun main() {
//     val board1 = arrayOf(
//     arrayOf("","",""),
//     arrayOf("","",""),
//     arrayOf("X","",""))
    
//     print(generateMove(board1,"hard"))
    
// }
