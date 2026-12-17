/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				cream: '#FFF7E8',
				green: '#205C33',
				'green-deep': '#123A1F',
				'green-dark': '#0D2B16',
				'green-footer': '#081F10',
				gold: '#F2B705',
				'gold-ink': '#231A00',
				ink: '#1D261B'
			},
			fontFamily: {
				display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
				sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
				hand: ['Caveat', 'cursive']
			}
		}
	},
	plugins: []
}
