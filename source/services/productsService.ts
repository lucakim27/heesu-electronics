import type { Product } from '@/types/product';
import { PRODUCTS } from '@/data/products';
import { ApiError } from '@/utils/apiError';

export const productsService = {
	async getAllProducts(): Promise<Product[]> {
		await new Promise((resolve, reject) => {
			setTimeout(() => {
				const shouldFail = false;
				if (shouldFail) {
					reject(new ApiError('Simulated server error', 500));
					return;
				}
				resolve(undefined);
			}, 500);
		});

		return PRODUCTS;
	},
	async getProductById(id: string): Promise<Product | null> {
		await new Promise((resolve, reject) => {
			setTimeout(() => {
				const shouldFail = false;
				if (shouldFail) {
					reject(new ApiError('Simulated server error', 500));
					return;
				}
				resolve(undefined);
			}, 500);
		});

		return  PRODUCTS.find((item) => item.id === id) ?? null;
	}
};

// export const productsService = {
// 	async getAllProducts(): Promise<Product[]> {
// 		try {
// 			const url = 'https://heesu-electronics-server.onrender.com/products';
// 			const response = await fetch(url);

// 			if (!response.ok) {
// 				throw new ApiError(`HTTP error! Status: ${response.status}`, response.status);
// 			}

// 			const json = (await response.json()) as Product[];

// 			return json;
// 		} catch (error) {
// 			console.error('Failed to fetch products:', error);
// 			throw error;
// 		}
// 	}
// };
