"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const PRODUCTS = [
  { sku: "SKU-1042", name: "House Blend 250g", category: "Coffee", stock: 82, orders: 14 },
  { sku: "SKU-1088", name: "Oat Milk 1L", category: "Dairy alt.", stock: 31, orders: 9 },
  { sku: "SKU-1120", name: "Ceramic Cup 8oz", category: "Merch", stock: 12, orders: 3 },
  { sku: "SKU-1177", name: "Cold Brew 500ml", category: "Coffee", stock: 0, orders: 6 },
];

/** Illustrative POS view. Sample data only. */
export default function InventoryMock() {
  const [selected, setSelected] = useState(PRODUCTS[0].sku);
  const item = PRODUCTS.find((p) => p.sku === selected) ?? PRODUCTS[0];

  return (
    <div className="border border-ink/10 bg-[#0a0d11]">
      <div className="flex items-center justify-between border-b border-ink/10 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/70">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" /> POS / inventory
        </div>
        <span className="border border-ink/15 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">
          illustrative data
        </span>
      </div>

      <div className="grid gap-0 sm:grid-cols-[1.5fr_1fr]">
        <div className="border-b border-ink/10 sm:border-b-0 sm:border-r">
          {PRODUCTS.map((p) => (
            <button
              key={p.sku}
              type="button"
              onClick={() => setSelected(p.sku)}
              aria-pressed={selected === p.sku}
              className={cn(
                "flex w-full items-center gap-3 border-b border-ink/[0.06] px-4 py-2.5 text-left transition-colors last:border-b-0",
                selected === p.sku ? "bg-lime/[0.07]" : "hover:bg-ink/[0.03]"
              )}
            >
              <span className="w-[68px] shrink-0 font-mono text-[8px] text-muted/70">{p.sku}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11.5px] text-ink/80">{p.name}</span>
                <span className="mt-1 flex items-center gap-1.5">
                  <span className="h-1 flex-1 bg-ink/10">
                    <span
                      className={cn("block h-full", p.stock === 0 ? "bg-danger" : p.stock < 20 ? "bg-cyan" : "bg-lime")}
                      style={{ width: `${p.stock}%` }}
                    />
                  </span>
                  <span className="w-7 text-right font-mono text-[8px] text-muted/70">{p.stock}</span>
                </span>
              </span>
              <span className="font-mono text-[8px] text-muted/70">{p.orders} ord</span>
            </button>
          ))}
        </div>

        <div className="p-4">
          <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">Selected item</div>
          <div className="mt-1.5 text-[12.5px] text-ink/85">{item.name}</div>
          <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-muted/70">{item.category}</div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="border border-ink/10 p-2">
              <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">Stock</div>
              <div className="mt-1 font-display text-xl leading-none">{item.stock}</div>
            </div>
            <div className="border border-ink/10 p-2">
              <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">Open orders</div>
              <div className="mt-1 font-display text-xl leading-none">{item.orders}</div>
            </div>
          </div>

          <div className="mt-3 border border-ink/10 p-2.5">
            <div className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted/70">Cart</div>
            <div className="mt-2 space-y-1.5">
              {[["Espresso", "×2"], ["House Blend 250g", "×1"]].map(([n, q]) => (
                <div key={n} className="flex justify-between font-mono text-[9px] text-ink/70">
                  <span>{n}</span>
                  <span className="text-muted/70">{q}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between border-t border-ink/10 pt-2 font-mono text-[9px]">
              <span className="text-muted/70">Total</span>
              <span className="text-lime">PKR 1,240</span>
            </div>
          </div>
          <div className="mt-2 bg-lime px-2 py-1.5 text-center font-mono text-[8px] uppercase tracking-[0.14em] text-black">
            Dispatch order
          </div>
        </div>
      </div>
    </div>
  );
}
