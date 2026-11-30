import type { FilterOption } from '@/types/product';

export const CATEGORIES: { label: string; value: FilterOption }[] = [
	{ label : 'All', value : 'all' },
	{ label : 'Audio', value : 'audio' },
	{ label : 'Phone', value : 'phone' },
	{ label : 'Tablet', value : 'tablet' },
	{ label : 'Laptop', value : 'laptop' }
];
