"use client"

import LoginForm from "@/components/authentication/login-form"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ModeToggle() {
    const [mounted, setMounted] = useState(false)
    const { setTheme, resolvedTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg p-2">
                <Sun className="h-[1.2rem] w-[1.2rem] opacity-0" />
            </button>
        )
    }

    const isDark = resolvedTheme === "dark"

    const toggleTheme = () => {
        setTheme(isDark ? "light" : "dark")
    }

    return (
        <>

            <button
                onClick={toggleTheme}
                className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg p-2 text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
                aria-label="Toggle theme"
            >
                {/* Sun Icon (Shown in Light Mode) */}
                <Sun className={`h-[1.2rem] w-[1.2rem] transition-all duration-300 ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />

                {/* Moon Icon (Shown in Dark Mode) */}
                <Moon className={`absolute h-[1.2rem] w-[1.2rem] transition-all duration-300 ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} />
            </button>
        </>
    )
}