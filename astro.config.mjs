// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'fundamentos-computadores',
	parts: [
		{ label: { es: 'Representar la información', en: 'Representing information' }, topics: [1, 2, 3, 4, 5, 6] },
		{ label: { es: 'Circuitos combinacionales', en: 'Combinational circuits' }, topics: [7, 8, 9, 10, 11] },
		{ label: { es: 'Circuitos secuenciales', en: 'Sequential circuits' }, topics: [12, 13, 14, 15] },
		{ label: { es: 'De los circuitos al procesador', en: 'From circuits to the processor' }, topics: [16, 17] },
		{ label: { es: 'El computador', en: 'The computer' }, topics: [18, 19, 20] },
	],
	figures: '@computer-science-practice/toolkit/figures/redes/figure.js',
	// Números, funciones, tablas y programas para el procesador inventado.
	digital: true,
	sectionNames: { tablas: { es: 'Tablas', en: 'Tables' } },
	name: { es: 'Fundamentos de Computadores', en: 'Computer Fundamentals' },
	starlight: {
		customCss: [
			'@computer-science-practice/toolkit/styles/redes.css',
			'@computer-science-practice/toolkit/styles/figures.css',
			'./src/styles/fundamentos-computadores.css',
		],
	},
	description: {
		es: 'Cómo funciona un computador por dentro: números en binario, álgebra de Boole, circuitos combinacionales y secuenciales, y un procesador sencillo que se programa en la página.',
		en: 'How a computer works inside: binary numbers, Boolean algebra, combinational and sequential circuits, and a simple processor that you program on the page.',
	},
});
