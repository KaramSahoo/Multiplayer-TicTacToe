package com.cse535.tictactoe

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise

class GameModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "GameModule"
    }

    @ReactMethod
    fun generateMove(board: Array<Array<String>>, difficulty: String, promise: Promise) {
        try {
            val move = generateMove(board, difficulty)
            promise.resolve(arrayOf(move.first, move.second))
        } catch (e: Exception) {
            promise.reject("Error", e)
        }
    }

    @ReactMethod
    fun checkWinner(board: Array<Array<String>>, promise: Promise) {
        try {
            val winner = checkWinner(board)
            promise.resolve(winner)
        } catch (e: Exception) {
            promise.reject("Error", e)
        }
    }
}