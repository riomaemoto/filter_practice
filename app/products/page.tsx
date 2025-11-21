"use client";

import * as Slider from "@radix-ui/react-slider";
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
  const [max, setMax] = useState("10000000");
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
          <label className="block font-medium">Price Range</label>

          {/* Price input fields */}
          <div className="flex gap-2 items-center">
            <input
              type="number"
              className="w-full border rounded p-1"
              placeholder="Min"
              value={min}
              onChange={(e) => setMin(e.target.value)}
              onBlur={(e) => {
                const val = Number(e.target.value);
                if (val < 0) setMin("0");
                else if (val > Number(max)) setMin(max);
              }}
            />
            <span>-</span>
            <input
              type="number"
              className="w-full border rounded p-1"
              placeholder="Max"
              value={max}
              onChange={(e) => setMax(e.target.value)}
              onBlur={(e) => {
                const val = Number(e.target.value);
                if (val > 10000000) setMax("10000000");
                else if (val < Number(min)) setMax(min);
              }}
            />
          </div>

          <Slider.Root
            className="relative flex items-center select-none touch-none w-full h-5"
            min={0}
            max={10000000}
            step={1000}
            value={[Number(min) || 0, Number(max) || 10000000]}
            onValueChange={(val) => {
              setMin(val[0].toString());
              setMax(val[1].toString());
            }}
          >
            <Slider.Track className="bg-gray-300 relative grow h-1 rounded-full">
              <Slider.Range className="absolute bg-blue-500 h-full rounded-full" />
            </Slider.Track>

            {/* Car thumbs */}
            <Slider.Thumb className="block w-8 h-8 flex items-center justify-center cursor-pointer focus:outline-none -ml-6">
              🚗
            </Slider.Thumb>
            <Slider.Thumb className="block w-8 h-8 flex items-center justify-center cursor-pointer focus:outline-none -mr-6">
              🚗
            </Slider.Thumb>
          </Slider.Root>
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
