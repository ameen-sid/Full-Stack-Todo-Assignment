import type { Config } from "tailwindcss";

export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				'brand-dark': '#1B262C',     // Darkest (for cards)
				'brand-blue': '#0F4C75',     // Main background
				'brand-accent': '#3282B8',   // Buttons and links
				'brand-light': '#BBE1FA',    // Main text
			},
			fontFamily: {
				sans: ['Inter', 'sans-serif'],
			},
		}
	}
} satisfies Config;