import axios from "axios";
import { useEffect, useState } from "react";

export default function CartCard({
  productId,
  qty,
  onQtyChange,
  onDelete,
}) {
  const [product, setProduct] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) {
      axios
        .get(`${import.meta.env.VITE_BACKEND_URL}/api/products/${productId}`)
        .then((response) => {
          if (response.data) {
            setProduct(response.data);
            setLoaded(true);
          } else {
            onDelete(); // Product doesn't exist → delete from cart
          }
        })
        .catch((error) => {
          console.error("Failed to load product:", error);
          onDelete();
        });
    }
  }, [productId]);

  if (!product) return null;

  return (
    <tr className="text-center hover:bg-red-100">

      {/* ✅ Image */}
      <td>
        <img
          src={product.images?.[0]}
          alt={product.productName}
          className="w-[90px] h-[90px] object-cover mx-auto"
          onError={(e) => {
            e.target.src = "/default.png"; // fallback image
          }}
        />
      </td>

      {/* ✅ Product name & ID */}
      <td>{product.productName}</td>
      <td>{productId}</td>

      {/* ✅ Quantity input */}
      <td>
        <input
          type="number"
          value={qty}
          min={1}
          className="w-16 text-center border rounded"
          onChange={(e) =>
            onQtyChange(productId, parseInt(e.target.value) || 1)
          }
        />
      </td>

      {/* ✅ Price and total */}
      <td>LKR. {product.lastPrice.toFixed(2)}</td>
      <td>LKR. {(product.lastPrice * qty).toFixed(2)}</td>

      {/* ✅ Delete button */}
      <td>
        <button
          onClick={onDelete}
          className="px-2 py-1 text-white bg-red-500 rounded hover:bg-red-600"
        >
          🗑
        </button>
      </td>
    </tr>
  );
}
