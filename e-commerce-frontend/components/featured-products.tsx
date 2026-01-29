"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";

const products = [
  {
    id: 1,
    name: "Ultra Pro Wireless Earbuds",
    category: "Audio",
    price: 199,
    originalPrice: 249,
    rating: 4.8,
    reviews: 1234,
    badge: "Best Seller",
    inStock: true,
  },
  {
    id: 2,
    name: "ProBook 16 Laptop",
    category: "Laptops",
    price: 1499,
    rating: 4.9,
    reviews: 567,
    badge: "New",
    inStock: true,
  },
  {
    id: 3,
    name: "Smart Watch Series X",
    category: "Wearables",
    price: 399,
    originalPrice: 449,
    rating: 4.7,
    reviews: 892,
    inStock: true,
  },
  {
    id: 4,
    name: "4K Gaming Monitor 27\"",
    category: "Gaming",
    price: 649,
    rating: 4.6,
    reviews: 445,
    inStock: true,
  },
  {
    id: 5,
    name: "Flagship Smartphone 15",
    category: "Smartphones",
    price: 1099,
    originalPrice: 1199,
    rating: 4.9,
    reviews: 2341,
    badge: "Popular",
    inStock: true,
  },
  {
    id: 6,
    name: "Premium Noise-Canceling Headphones",
    category: "Audio",
    price: 349,
    rating: 4.8,
    reviews: 1678,
    inStock: true,
  },
  {
    id: 7,
    name: "Portable SSD 2TB",
    category: "Accessories",
    price: 179,
    originalPrice: 219,
    rating: 4.7,
    reviews: 923,
    inStock: true,
  },
  {
    id: 8,
    name: "Wireless Gaming Controller",
    category: "Gaming",
    price: 79,
    rating: 4.5,
    reviews: 567,
    inStock: false,
  },
];

const filters = ["All", "New Arrivals", "Best Sellers", "On Sale"];

export function FeaturedProducts() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts = products.filter((product) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "New Arrivals") return product.badge === "New";
    if (activeFilter === "Best Sellers")
      return product.badge === "Best Seller" || product.badge === "Popular";
    if (activeFilter === "On Sale") return product.originalPrice !== undefined;
    return true;
  });

  return (
    <section className="border-b border-border py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
              Featured Products
            </h2>
            <p className="mt-2 text-muted-foreground">
              Handpicked selections for tech enthusiasts
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
