import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4
                    flex flex-col items-center text-center">

      {/* ✅ FIXED LINK */}
      <Link to={`/products/${product.id}`}>
        <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl border border-gray-200 overflow-hidden transition-all duration-300 hover:scale-105 hover:-translate-y-1">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-32 h-32 object-contain mb-4"
          />
        </div>
      </Link>

      {/* product details */}
      <h2 className="text-lg font-semibold line-clamp-1">
        {product.title}
      </h2>

      <p className="text-sm text-gray-500 mt-1 line-clamp-2">
        {product.description}
      </p>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-xl font-bold text-green-600">
          ${product.price}
        </span>
        <span className="text-sm text-gray-400 line-through">
          ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
        </span>
      </div>

      <p className="mt-2 text-sm text-yellow-500">
        ⭐ {product.rating}
      </p>

      <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg
                         hover:bg-indigo-700 transition">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
