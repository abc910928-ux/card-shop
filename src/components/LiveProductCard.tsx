import type { ProductView } from "../lib/types";
import { useLiveStock } from "../lib/stock";
import { ProductCard } from "./ProductCard";

// 首頁、相關商品用：顯示扣掉訂單後的即時庫存（商品檔裡的 stock 是進貨總數）
export default function LiveProductCard({ p }: { p: ProductView }) {
  const stock = useLiveStock(p.id, p.stock);
  return <ProductCard p={stock === p.stock ? p : { ...p, stock }} />;
}
