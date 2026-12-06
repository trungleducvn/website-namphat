import { NextResponse } from "next/server";
import { getCategories, getProducts } from "@/lib/repositories";

export const dynamic = "force-static";

export function GET() {
  const { items: products } = getProducts({ limit: 1000 });
  const categories = getCategories();
  return NextResponse.json({ products, categories });
}
