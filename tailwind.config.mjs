/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				cream: '#FFF7E8',
				paper: '#FFFFFF',
				green: '#205C33',
				'green-deep': '#174425',
				leaf: '#4C9A52',
				lime: '#DCE8B0',
				gold: '#F2B705',
				red: '#D9382B',
				ink: '#23281F',
				'ink-muted': '#4A5243',
				whatsapp: '#25D366',
				'whatsapp-ink': '#0F2B17'
			},
			fontFamily: {
				display: ['Fraunces', 'Georgia', 'serif'],
				sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
				hand: ['Caveat', 'cursive']
			},
			boxShadow: {
				card: '0 10px 30px -12px rgba(32, 92, 51, 0.12), 0 2px 8px -2px rgba(35, 40, 31, 0.06)',
				'card-hover':
					'0 18px 36px -14px rgba(32, 92, 51, 0.18), 0 4px 12px -2px rgba(35, 40, 31, 0.08)'
			},
			borderRadius: {
				card: '22px'
			}
		}
	},
	plugins: []
}
