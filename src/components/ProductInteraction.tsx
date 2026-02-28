"use client";

import useCartStore from "@/stores/cartStore";
import { ProductType } from "@/types";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const ProductInteraction = ({
  product,
  selectedSize,
  selectedColor,
}: {
  product: ProductType;
  selectedSize: string;
  selectedColor: string;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCartStore();

  const handleTypeChange = (type: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(type, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleQuantityChange = (type: "increment" | "decrement") => {
    if (type === "increment") {
      setQuantity((prev) => prev + 1);
    } else {
      if (quantity > 1) setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
      selectedColor,
      selectedSize,
    });
    toast.success("Produto adicionado ao carrinho!");
  };

  return (
    <div className="flex flex-col gap-6 mt-4">
      
      {/* TAMANHO */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500 font-medium">Tamanho</span>
        <div className="flex items-center gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => handleTypeChange("size", size)}
              className={`w-10 h-10 flex items-center justify-center rounded-md border transition font-medium
                ${selectedSize === size
                  ? "bg-gray-800 text-white border-gray-800"
                  : "bg-white text-gray-800 border-gray-300 hover:bg-gray-100"}`
              }
            >
              {size.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* COR */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500 font-medium">Cor</span>
        <div className="flex items-center gap-2">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => handleTypeChange("color", color)}
              className={`w-8 h-8 rounded-full border-2 transition 
                ${selectedColor === color ? "border-gray-800" : "border-gray-200"}`
              }
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* QUANTIDADE */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500 font-medium">Quantidade</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleQuantityChange("decrement")}
            className="flex items-center justify-center w-8 h-8 border border-gray-300 rounded-md hover:bg-gray-100 transition"
          >
            <Minus className="w-4 h-4 text-gray-600" />
          </button>
          <span className="w-6 text-center font-medium">{quantity}</span>
          <button
            onClick={() => handleQuantityChange("increment")}
            className="flex items-center justify-center w-8 h-8 border border-gray-300 rounded-md hover:bg-gray-100 transition"
          >
            <Plus className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* BOTÕES DE AÇÃO */}
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-medium transition"
        >
          <Plus className="w-4 h-4" />
          Adicionar ao Carrinho
        </button>
        <button className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-800 py-3 rounded-lg flex items-center justify-center gap-2 font-medium transition">
          <ShoppingCart className="w-4 h-4" />
          Comprar Agora
        </button>
      </div>
    </div>
  );
};

export default ProductInteraction;