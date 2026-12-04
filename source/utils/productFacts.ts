import type { Product } from "@/types/product";
import type { InfoGroup } from "@/types/info-card";
import { formatDate, getDiscountedPrice } from "@/utils/normalization";

type FactRow = [label: string, value: string | number | undefined];

export function buildProductFacts(item: Product): InfoGroup[] {
  const discountedPrice = getDiscountedPrice(
    item.price,
    item.discountPercentage,
  );

  const groups: Array<{ label: string; rows: FactRow[]; image?: string }> = [
    {
      label: "PRICING",
      rows: [
        ["Price", `$${item.price}`],
        [
          "Discount",
          item.discountPercentage !== undefined
            ? `${item.discountPercentage}%`
            : undefined,
        ],
        ["After discount", discountedPrice ? `$${discountedPrice}` : undefined],
      ],
    },
    {
      label: "INVENTORY",
      rows: [
        ["Availability", item.availabilityStatus],
        ["Units in stock", item.stock],
        ["Minimum order", item.minimumOrderQuantity],
      ],
    },
    {
      label: "PHYSICAL",
      rows: [
        ["Weight", item.weight],
        ["Width", item.dimensions?.width],
        ["Height", item.dimensions?.height],
        ["Depth", item.dimensions?.depth],
      ],
    },
    {
      label: "IDENTIFIERS",
      rows: [
        ["SKU", item.code],
        ["Brand", item.brand],
        ["Barcode", item.meta?.barcode],
        ["Tags", item.tags.join(", ")],
      ],
      image: item.meta?.qrCode,
    },
    {
      label: "RATING",
      rows: [
        [
          "Rating",
          item.rating !== undefined ? `${item.rating} / 5` : undefined,
        ],
        ["Reviews", item.reviews.length],
      ],
    },
    {
      label: "LISTING",
      rows: [
        ["Created", formatDate(item.meta?.createdAt)],
        ["Last updated", formatDate(item.meta?.updatedAt)],
      ],
    },
  ];

  return groups
    .map((group) => ({
      label: group.label,
      image: group.image,
      rows: group.rows
        .filter(([, value]) => value !== undefined && value !== "")
        .map(([label, value]) => ({ label, value: String(value) })),
    }))
    .filter((group) => group.rows.length > 0);
}
