import { AccordionObjectItem, AccordionItem } from '@/types/accordion';

export function normalizeId(rawId: string | string[] | undefined): string | null {
	const id = Array.isArray(rawId) ? rawId[0] : rawId;
	return id && id.trim() ? id : null;
};

export function normalizeAccordionItems(
	items: string | AccordionItem[]
): AccordionObjectItem[] {
	const rawList =
		typeof items === 'string' ? items.split(',').map((entry) => entry.trim()).filter(Boolean) : items;

	return rawList.map((entry) =>
		typeof entry === 'string' ? { title : entry } : entry
	);
}
