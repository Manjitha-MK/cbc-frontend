import axios from "axios";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import {
  Minus,
  Plus,
  Trash2,
  ImageOff,
} from "lucide-react";

export default function CartCard({
  productId,
  qty,
  onQtyChange,
  onDelete,
  readOnly = false,
}) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setProduct(null);
    setImageError(false);

    axios
      .get(
        `${import.meta.env.VITE_BACKEND_URL}/api/products/${productId}`
      )
      .then((response) => {
        if (!active) return;

        if (response.data) {
          setProduct(response.data);
        } else if (!readOnly && onDelete) {
          onDelete();
        }
      })
      .catch((error) => {
        if (!active) return;

        console.error("Failed to load product:", error);

        // Remove unavailable products from the editable cart.
        // Do not modify the cart from the shipping summary.
        if (!readOnly && onDelete) {
          onDelete();
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [productId, readOnly]);

  // Loading state
  if (loading) {
    return (
      <tr>
        <td
          colSpan={readOnly ? 6 : 7}
          className="px-4 py-8 text-center text-sm text-[#9A8176]"
        >
          Loading product...
        </td>
      </tr>
    );
  }

  if (!product) {
    return (
      <tr>
        <td
          colSpan={readOnly ? 6 : 7}
          className="px-4 py-6 text-center text-sm text-[#9A8176]"
        >
          Product unavailable.
        </td>
      </tr>
    );
  }

  const price = Number(product.lastPrice) || 0;
  const itemTotal = price * Number(qty || 0);

  const formatPrice = (value) =>
    `LKR ${value.toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <tr className="group border-b border-[#E8DAD2] transition-colors duration-300 hover:bg-[#FCF8F5]">

      {/* Product image */}
      <td className="px-4 py-5">
        <div className="mx-auto h-20 w-20 overflow-hidden rounded-xl bg-[#F8F3EF]">

          {product.images?.[0] && !imageError ? (
            <img
              src={product.images[0]}
              alt={product.productName}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#B88978]">
              <ImageOff size={24} />
            </div>
          )}

        </div>
      </td>

      {/* Product name */}
      <td className="px-4 py-5 text-left">
        <p className="font-semibold text-[#3D302C]">
          {product.productName}
        </p>

        <p className="mt-1 text-xs text-[#9A8176]">
          Premium Beauty Collection
        </p>
      </td>

      {/* Product ID */}
      <td className="px-4 py-5">
        <span className="text-xs tracking-wide text-[#9A8176]">
          {productId}
        </span>
      </td>

      {/* Quantity */}
      <td className="px-4 py-5">

        {readOnly ? (

          // Shipping page: read-only quantity
          <span className="inline-flex min-w-10 items-center justify-center rounded-lg bg-[#F8F3EF] px-3 py-2 text-sm font-semibold text-[#3D302C]">
            {qty}
          </span>

        ) : (

          // Cart page: editable quantity
          <div className="mx-auto flex w-fit items-center rounded-lg border border-[#E8DAD2] bg-white">

            <button
              type="button"
              onClick={() =>
                onQtyChange?.(
                  productId,
                  Math.max(1, Number(qty) - 1)
                )
              }
              disabled={qty <= 1}
              className="p-2 text-[#9A765F] transition hover:bg-[#F8F3EF] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>

            <span className="min-w-8 text-center text-sm font-semibold text-[#3D302C]">
              {qty}
            </span>

            <button
              type="button"
              onClick={() =>
                onQtyChange?.(productId, Number(qty) + 1)
              }
              className="p-2 text-[#9A765F] transition hover:bg-[#F8F3EF]"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>

          </div>
        )}

      </td>

      {/* Unit price */}
      <td className="whitespace-nowrap px-4 py-5 text-sm text-[#806B62]">
        {formatPrice(price)}
      </td>

      {/* Item total */}
      <td className="px-4 py-5 whitespace-nowrap">
        <span className="font-semibold text-[#3D302C]">
          {formatPrice(itemTotal)}
        </span>
      </td>

      {/* Delete button - only cart page */}
      {!readOnly && (
        <td className="px-4 py-5">

          <button
            type="button"
            onClick={onDelete}
            className="rounded-lg p-2.5 text-[#B88978] transition duration-300 hover:bg-[#F5E8E3] hover:text-red-600"
            aria-label={`Remove ${product.productName} from cart`}
            title="Remove item"
          >
            <Trash2 size={18} />
          </button>

        </td>
      )}

    </tr>
  );
}

CartCard.propTypes = {
  productId: PropTypes.string.isRequired,
  qty: PropTypes.number.isRequired,
  onQtyChange: PropTypes.func,
  onDelete: PropTypes.func,
  readOnly: PropTypes.bool,
};
