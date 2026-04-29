@file:JsExport
package com.github.jetbrains.jsexport

import com.github.jetbrains.modulea.ClassFromA
import com.github.jetbrains.moduleb.ClassFromB

class MyClass(val property: Int) {
    class Nested(val nestedProperty: Int)
}

fun sum(a: MyClass, b: MyClass.Nested): Int =
    a.property + b.nestedProperty

fun useClassFromA(): ClassFromA {
    return ClassFromA("class_A")
}

fun useClassFromB(): ClassFromB {
    return ClassFromB("class_B")
}

fun sharedFunction(): Int = 15

fun String.repeated(times: Int): String {
    return "hello hello!"
}

@JsName("overloadedByString")
fun overloaded(x: String) {}

@JsName("overloadedByInt")
fun overloaded(x: Int) {}

@JsName("overloadedByDouble")
fun overloaded(x: Double) {}

