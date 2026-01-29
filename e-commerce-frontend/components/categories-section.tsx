"use client";

import Link from "next/link";
import {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Cable,
  Gamepad2,
} from "lucide-react";

const categories = [
  {
    name: "Smartphones",
    icon: Smartphone,
    count: 124,
    href: "#smartphones",
  },
  {
    name: "Laptops",
    icon: Laptop,
    count: 86,
    href: "#laptops",
  },
  {
    name: "Audio",
    icon: Headphones,
    count: 203,
    href: "#audio",
  },
  {
    name: "Wearables",
    icon: Watch,
    count: 67,
    href: "#wearables",
  },
  {
    name: "Accessories",
    icon: Cable,
    count: 312,
    href: "#accessories",
  },
  {
    name: "Gaming",
    icon: Gamepad2,
    count: 156,
    href: "#gaming",
  },
];

export function CategoriesSection() {
  return (
    <section className="border-b border-border py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
            Shop by Category
          </h2>
          <p className="mt-4 text-muted-foreground">
            Browse our wide selection of premium electronics
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:border-accent hover:bg-card/80"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary transition-colors group-hover:bg-accent/20">
                <category.icon className="h-7 w-7 text-foreground transition-colors group-hover:text-accent" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold">{category.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {category.count} products
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
