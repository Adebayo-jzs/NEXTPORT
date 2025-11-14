"use client";
import { useTheme } from "next-themes";

export const ThemeToggle = () => {
    const {theme, setTheme} = useTheme();

    return(
        <>
        <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        style={{
        padding: "10px 20px",
        background: "gray",
        color: "white",
        borderRadius: "8px",
        }}
        >
            Toggle{theme === "light" ? "🌙 Dark": "☀️ Light"} Mode
        </button>
        <h1>Hello World</h1>
        </>
    );
}