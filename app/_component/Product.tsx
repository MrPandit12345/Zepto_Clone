"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const Product = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="grid grid-cols-4 gap-8">
      {products.map((item: Product) => (
        <div key={item.id}>
        <img src={item.image} alt={item.title} className="rounded-lg w-full h-50 object-fill" />
          <h1 className="text-black text-md font-bold mt-4 line-clamp-2">{item.title}</h1>
          <p className="text-black line-clamp-1">{item.description}</p>
          <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Product;
