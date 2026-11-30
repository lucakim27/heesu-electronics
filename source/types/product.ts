export interface Product {
	id: string;
	code: string;
	name: string;
	category: string;
	spec: string;
	price: number;
	tagline: string;
	description: string;
	highlights: Array<string | ProductHighlight>;
};

export type FilterOption =	'all' | 'audio' | 'phone' | 'tablet' | 'laptop';

export interface ProductHighlight {
	title: string;
	content?: string;
};
