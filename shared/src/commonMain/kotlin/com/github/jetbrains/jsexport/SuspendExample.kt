@file:JsExport
package com.github.jetbrains.jsexport

import kotlinx.coroutines.delay

class User(val name: String, val age: Int)

class UsersViewModel {
    suspend fun loadUsers(): List<User> {
        delay(2000)
        return listOf(
            User("John Doe", 30),
            User("Jane Doe", 25)
        )
    }
}