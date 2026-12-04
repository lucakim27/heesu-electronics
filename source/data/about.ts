import type { Principle, Spec } from '@/types/about';

export const PRINCIPLES: Principle[] = [
	{
		code : '01',
		title : 'Clear Product Information',
		description :
      'Every product page shows the price, stock, warranty, shipping, and return terms up front, so you know exactly what you are buying.',
	},
	{
		code : '02',
		title : 'Distraction-Free Browsing',
		description :
      'A calm, monochrome-first interface with simple search and category filters keeps the focus on the products, not the noise.',
	},
	{
		code : '03',
		title : 'One Store, Many Categories',
		description :
      'From beauty and groceries to furniture, fashion, and electronics, everything lives in one place and is easy to browse by category.',
	}
];

export const SPECS: Spec[] = [
	{ label : 'FOUNDED', value : '2026' },
	{ label : 'DESIGN STUDIO', value : 'KUALA LUMPUR / SEOUL' },
	{ label : 'PRODUCT LINEUP', value : 'BEAUTY · HOME · FASHION · GROCERIES · ELECTRONICS' },
	{ label : 'WARRANTY', value : 'SHOWN ON EACH PRODUCT PAGE' }
];
