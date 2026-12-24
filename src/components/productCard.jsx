
import { Link } from "react-router-dom";

/* eslint-disable react/prop-types */
export default function Productcard({ product }) {
  const imageUrl = product?.images?.[0] || "/fallback-image.jpg";

  const currentPrice = Number(product?.price);
  const originalPrice = Number(product?.lastPrice);

  const hasDiscount =
    Number.isFinite(currentPrice) &&
    Number.isFinite(originalPrice) &&
    originalPrice > currentPrice;

  const discountPercentage = hasDiscount
    ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
    : 0;

  return (
    <Link to={`/productInfo/${product.productId}`}>
      <div className="w-full max-w-[300px] h-[450px] bg-white m-4 rounded-xl shadow-lg shadow-gray-500 hover:shadow-gray-300 hover:border-[3px] overflow-hidden flex flex-col">
        <div className="w-full h-[60%] bg-gray-100 relative">
          <img
            src={imageUrl}
            alt={product.productName || "Product image"}
            className="object-cover w-full h-full"
            onError={(e) => {
              e.target.src = "/fallback-image.jpg";
              e.target.onerror = null;
            }}
          />

          {hasDiscount && (
            <span className="absolute px-3 py-1 text-xs font-bold text-white bg-red-500 rounded-full top-3 left-3">
              {discountPercentage}% OFF
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between h-[40%] p-4">
          <h1 className="text-xl font-bold text-center truncate">
            {product.productName}
          </h1>

          <h2 className="text-sm text-center text-gray-400">
            {product.productId}
          </h2>

          <div className="flex items-center gap-3">
            <p className="text-lg font-semibold text-green-700">
              LKR {currentPrice.toFixed(2)}
            </p>

            {hasDiscount && (
              <p className="text-sm font-medium text-gray-500 line-through">
                LKR {originalPrice.toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
