@file:JsExport
package com.github.jetbrains.jsexport

// 1. define a fun interface
@JsNoRuntime
fun interface Platform {
    fun md5hasher(input: String): String

    companion object {
        @JsStatic
        val staticProperty = "static property"
    }
}

value class Hash(val value: String)

// 2. use that provided closure
fun calculateHashWith(platform: Platform): Hash {
    return Hash(platform.md5hasher("example"))
}