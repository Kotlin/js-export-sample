plugins {
    alias(libs.plugins.kotlinMultiplatform)
}

version = "1.0.2"

kotlin {
    js {
        nodejs()
        outputModuleName = "module-b"
        compilerOptions {
            optIn.add("kotlin.js.ExperimentalJsNoRuntime" )
        }
    }
}