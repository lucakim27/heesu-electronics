import type {
  DummyJsonProduct,
  DummyProductsResponse,
  Product,
  ProductsPage,
} from "@/types/product";

export const toProduct = (item: DummyJsonProduct): Product => {
  const tags = item.tags ?? [];

  return {
    id: String(item.id),
    code: item.sku ?? String(item.id),
    name: item.title,
    category: item.category,
    spec: item.brand ?? tags.join(", "),
    price: item.price,
    stock: item.stock ?? 0,
    tagline: tags.join(" · "),
    description: item.description ?? "",
    highlights: [
      { title: "Warranty", content: item.warrantyInformation },
      { title: "Shipping", content: item.shippingInformation },
      { title: "Returns", content: item.returnPolicy },
    ],
    brand: item.brand ?? "",
    tags,
    discountPercentage: item.discountPercentage,
    rating: item.rating,
    weight: item.weight,
    dimensions: item.dimensions,
    availabilityStatus: item.availabilityStatus,
    minimumOrderQuantity: item.minimumOrderQuantity,
    reviews: item.reviews ?? [],
    meta: item.meta,
    images: item.images?.length
      ? item.images
      : item.thumbnail
        ? [item.thumbnail]
        : [],
  };
};

export const toProductsPage = (json: DummyProductsResponse): ProductsPage => ({
  products: json.products.map(toProduct),
  total: json.total,
});
