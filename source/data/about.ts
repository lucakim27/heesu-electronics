import type { Principle, Spec } from '@/types/about';

export const PRINCIPLES: Principle[] = [
	{
		code : '01',
		title : 'Transparent Engineering',
		description :
      'We strip away unnecessary decoration so the materials, circuitry, and structural intent speak for themselves.',
	},
	{
		code : '02',
		title : 'Distraction-Free Software',
		description :
      'Every device ships with a calm, monochrome-first interface designed to return focus and time back to the user.',
	},
	{
		code : '03',
		title : 'Built to Endure',
		description :
      'CNC-milled aluminum, modular components, and long-term firmware support mean fewer replacements and less waste.',
	}
];

export const SPECS: Spec[] = [
	{ label : 'FOUNDED', value : '2026' },
	{ label : 'DESIGN STUDIO', value : 'KUALA LUMPUR / SEOUL' },
	{ label : 'PRODUCT LINEUP', value : 'AUDIO · PHONE · TABLET · LAPTOP' },
	{ label : 'WARRANTY', value : '2-YEAR GLOBAL HARDWARE COVERAGE' }
];
