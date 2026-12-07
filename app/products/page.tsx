import type { Metadata } from "next"
import ProductsCatalog from "@/components/Products/ProductsCatalog"

export const metadata: Metadata = {
  title: "Products — Hilal_11",
  description:
    "Every product I've designed and built: Lokalhost.io, PrettyBills, SloplessUI, Snaplnk and TensorLM — what they do, how they're built and where to try them.",
}

export default function ProductsPage() {
  return (
    <div className="w-full bg-neutral-50 px-2 dark:bg-neutral-950">
      <main className="mx-auto w-full max-w-7xl border-x border-neutral-300 pt-28 dark:border-neutral-800">
        <ProductsCatalog />
      </main>
    </div>
  )
}
