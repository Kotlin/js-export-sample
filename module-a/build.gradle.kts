plugins {
    alias(libs.plugins.kotlinMultiplatform)
}

version = "1.0.5"

kotlin {
    js {
        nodejs()
        outputModuleName = "module-a"
        compilerOptions {
            optIn.add("kotlin.js.ExperimentalJsNoRuntime" )
        }
    }
}