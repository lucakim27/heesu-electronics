import type { Product } from '@/types/product';

export const PRODUCTS: Product[] = [
	{
		id: 'ear-1',
		code: '01',
		name: 'Heesu Ear (1)',
		category: 'audio',
		spec: 'ANC · 45dB',
		price: 149,
		tagline: 'Pure sound. Transparent engineering.',
		description: 'Custom 11.6mm dynamic drivers housed in an ultra-lightweight transparent casing with adaptive active noise cancellation.',
		highlights: [
			{
				title: 'Up to 45dB Hybrid ANC',
				content: 'Dual feedforward and feedback microphones adapt in real time to low-frequency cabin, commute, and office noise.'
			},
			{
				title: '34 hours total playback with case',
				content: 'Up to 7.5 hours on a single charge with ANC off, plus a 10-minute quick charge for hours of listening.'
			},
			{
				title: 'Dual-device connection',
				content: 'Stay paired to your laptop and phone simultaneously and switch audio automatically between calls and media.'
			}
		]
	},
	{
		id: 'headphone-a',
		code: '02',
		name: 'Heesu Headphone (a)',
		category: 'audio',
		spec: 'Spatial · 40hr',
		price: 249,
		tagline: 'Studio acoustics without the weight.',
		description: 'Precision-milled aluminum earcups paired with memory-foam cushions and low-latency lossless wireless audio.',
		highlights: [
			{
				title: '40mm bio-cellulose drivers',
				content: 'Tuned for clean transient response, tight bass control, and natural vocal presence across genres.'
			},
			{
				title: '40-hour battery life',
				content: 'Extended multi-day listening sessions on a single charge, with fast top-ups over USB-C.'
			},
			{
				title: 'USB-C lossless DAC mode',
				content: 'Connect directly via USB-C for high-resolution wired playback and near-zero latency during editing or gaming.'
			}
		]
	},
	{
		id: 'phone-1',
		code: '03',
		name: 'Heesu Phone (1)',
		category: 'phone',
		spec: '6.7" OLED · 120Hz',
		price: 599,
		tagline: 'Less distraction. More intention.',
		description: 'Symmetrical bezels, monochrome-first OS, and rear LED glyph notifications engineered for glanceable utility.',
		highlights: [
			{
				title: '6.7" LTPO OLED (1–120Hz)',
				content: 'Dynamically scales refresh rate from 1Hz up to 120Hz for smooth scrolling and efficient always-on viewing.'
			},
			{
				title: 'Dual 50MP OIS camera system',
				content: 'Main and ultra-wide 50MP sensors with optical image stabilization for sharp low-light and everyday shots.'
			},
			{
				title: 'Glyph notification matrix',
				content: 'Customizable rear light patterns signal calls, timers, and charging status without pulling you into screen feeds.'
			}
		]
	},
	{
		id: 'phone-1a',
		code: '04',
		name: 'Heesu Phone (1a)',
		category: 'phone',
		spec: '6.5" AMOLED · 50MP',
		price: 399,
		tagline: 'Essential hardware, refined.',
		description: 'All-day battery efficiency and tactile physical controls in a durable matte-textured frame.',
		highlights: [
			{
				title: '6.5" 120Hz AMOLED display',
				content: 'Crisp everyday visuals with high contrast and fluid 120Hz motion in a compact footprint.'
			},
			{
				title: '5000mAh battery · 45W fast charge',
				content: 'Built to comfortably last a full day and recharge quickly when you are short on time.'
			},
			{
				title: 'Zero-bloat Heesu OS',
				content: 'Clean, predictable system tools focused on speed and clarity without preinstalled clutter.'
			}
		]
	},
	{
		id: 'pad-pro',
		code: '05',
		name: 'Heesu Pad Pro',
		category: 'tablet',
		spec: '11" Tandem OLED',
		price: 699,
		tagline: 'A canvas built for focus.',
		description: 'Ultra-thin 5.3mm unibody slate with high-brightness tandem OLED and magnetic stylus support.',
		highlights: [
			{
				title: '11" Tandem OLED · 1000 nits',
				content: 'Dual-layer OLED panel delivers deep blacks, rich color accuracy, and high peak brightness in bright rooms.'
			},
			{
				title: 'Quad-speaker array',
				content: 'Four tuned speakers adapt channel balance to orientation for clear stereo separation in landscape or portrait.'
			},
			{
				title: 'Magnetic pin keyboard connector',
				content: 'Snaps directly to a folio keyboard for low-latency input and power passthrough without Bluetooth pairing.'
			}
		]
	},
	{
		id: 'book-14',
		code: '06',
		name: 'Heesu Book 14',
		category: 'laptop',
		spec: '14" 2.8K · 16GB RAM',
		price: 1099,
		tagline: 'Industrial workstation portability.',
		description: 'CNC-machined chassis weighing 1.24kg with a 3:2 aspect ratio display and mechanical-feel key travel.',
		highlights: [
			{
				title: '14" 2.8K 120Hz 3:2 display',
				content: 'Taller 3:2 vertical space gives extra room for code, documents, and timelines alongside smooth 120Hz motion.'
			},
			{
				title: '16GB LPDDR5X · 1TB NVMe SSD',
				content: 'Responsive multitasking memory paired with fast solid-state storage for large projects and libraries.'
			},
			{
				title: 'Dual Thunderbolt 4 ports',
				content: 'Supports high-speed external displays, fast storage transfers, and charging on either side of the chassis.'
			}
		]
	}
];
