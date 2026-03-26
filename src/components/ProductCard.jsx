import React from "react";
import { useCart } from "../contexts/CartContext";
import { MessageCircle } from "lucide-react";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleInquire = () => {
    const message = `Hi, I'm interested in ${product.name}. Can you provide more details?`;
    const whatsappUrl = `https://wa.me/919399127741?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="group cursor-pointer">
      <div className="bg-white border border-gray-100 rounded-lg overflow-hidden hover:border-gray-200 transition-colors">
        <div className="aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <div className="mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</span>
          </div>
          <h3 className="text-sm font-medium text-gray-900 mb-1 leading-tight">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 mb-3 leading-relaxed">{product.description}</p>
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-light text-gray-900">
              ₹{product.price.toLocaleString()}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 bg-gray-900 text-white py-2 px-3 rounded text-xs font-medium hover:bg-gray-800 transition-colors"
            >
              Add to cart
            </button>
            <button
              onClick={handleInquire}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <MessageCircle size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
