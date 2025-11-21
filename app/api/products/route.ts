import { NextResponse } from "next/server";

const products = [
  { id: 1, name: "Nike Shoes", category: "shoes", price: 120 },
  { id: 2, name: "White T-shirt", category: "clothes", price: 30 },
  { id: 3, name: "Adidas Shoes", category: "shoes", price: 90 },
  { id: 4, name: "Denim Jacket", category: "clothes", price: 80 },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const category = searchParams.get("category");
  const min = Number(searchParams.get("min") || 0);
  const max = Number(searchParams.get("max") || 99999);
  const keyword = searchParams.get("keyword")?.toLowerCase() || "";

  const filtered = products.filter((p) => {
    const isCategoryOk = category ? p.category === category : true;
    const isPriceOk = p.price >= min && p.price <= max;
    const isKeywordOk = p.name.toLowerCase().includes(keyword);
    return isCategoryOk && isPriceOk && isKeywordOk;
  });

  return NextResponse.json(filtered);
}
