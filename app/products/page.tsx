"use client";

import { useEffect, useState } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState("");
  const [min, setMin] = useState("0");
  const [max, setMax] = useState("200");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (min) params.set("min", min);
      if (max) params.set("max", max);
      if (keyword) params.set("keyword", keyword);

      const res = await fetch("api/products?" + params.toString());
      const data: Product[] = await res.json();
      setProducts(data);
    };
    fetchProducts();
  }, [category, min, max, keyword]);

  return (
    <div className="flex gap-8 p-8">
      {/* Filter */}
      <div className="w-64 space-y-4 p-4 border rounded shadow">
        <h3 className="font-semibold text-lg">Filter</h3>
        <div>
          <label>Category</label>
          <select
            className="w-full border rounded p-1"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All</option>
            <option value="shoes">Shoes</option>
            <option value="clothes">Clothes</option>
          </select>
        </div>

        {/* Price Range */}
        <div className="space-y-2">
          <label className="block font-medium">
            Price: ${min} - ${max}
          </label>

          {/* Min slider */}
          <input
            type="range"
            min={0}
            max={200}
            value={min}
            onChange={(e) => {
              const val = e.target.value;
              if (Number(val) <= Number(max)) setMin(val);
            }}
            className="w-full h-2 bg-gray-200 rounded-lg accent-blue-500"
          />

          {/* Max slider */}
          <input
            type="range"
            min={0}
            max={200}
            value={max}
            onChange={(e) => {
              const val = e.target.value;
              if (Number(val) >= Number(min)) setMax(val);
            }}
            className="w-full h-2 bg-gray-200 rounded-lg accent-blue-500"
          />
        </div>

        <div>
          <label>Keyword</label>
          <input
            type="text"
            className="w-full border rounded p-1"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
      </div>

      {/* Product List */}
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-4">Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="p-4 border rounded shadow hover:shadow-md transition"
            >
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-600">
                Category: {product.category}
              </p>
              <p className="font-bold">${product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
