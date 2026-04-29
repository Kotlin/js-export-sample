plugins {
    alias(libs.plugins.kotlinMultiplatform)
}

kotlin {
    js {
        outputModuleName = "shared"

        browser()
        binaries.library()
        generateTypeScriptDefinitions()

        compilerOptions {
            target = "es2015"
        }

        compilations["main"].packageJson {
            name = "kmp-lib"
        }
    }

    compilerOptions {
        optIn.addAll(
            "kotlin.js.ExperimentalJsNoRuntime",
            "kotlin.js.ExperimentalJsExport",
            "kotlin.js.ExperimentalJsStatic"
        )
    }

    sourceSets.commonMain.dependencies {
        implementation(libs.kotlinx.coroutines.core)
        api(projects.moduleA)
        api(projects.moduleB)
    }
}

