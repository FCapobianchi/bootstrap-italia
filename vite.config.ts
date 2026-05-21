import { defineConfig } from 'vite';
import nette from '@nette/vite-plugin';
import path from 'path' 
import { fileURLToPath } from 'url'
const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
	plugins: [
		nette({
			entry: 'main.js',
		}),
	],

	build: {
		emptyOutDir: true,
	},

	css: {
		devSourcemap: true,
	},

	resolve: {
		alias: {
		// Questo risolve l'errore intercettando l'import di Bootstrap Italia
		'@splidejs/splide/src/css/core/index': path.resolve(
			__dirname,
			'node_modules/@splidejs/splide/dist/css/splide-core.min.css'
		),
		// Per sicurezza, mappa anche la cartella radice se usano altri import simili
		'@splidejs/splide/src': path.resolve(__dirname, 'node_modules/@splidejs/splide')
		}
	},

});
