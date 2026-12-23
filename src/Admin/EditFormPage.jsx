import axios from "axios";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCloudUploadAlt,
  FaImage,
  FaTimes,
  FaSave,
  FaBoxOpen,
  FaTag,
  FaDollarSign,
} from "react-icons/fa";
import uploadMediaToSupabase from "../Utils/mediaUpload";

export default function EditProductForm() {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state?.product;
  const fileInputRef = useRef(null);

  const [productId, setProductId] = useState(product?.productId || "");
  const [productName, setProductName] = useState(product?.productName || "");
  const [alternativeNames, setAlternativeNames] = useState(
    product?.altNames?.join(", ") || ""
  );

  const [existingImages, setExistingImages] = useState(
    product?.images || []
  );

  const [imageFiles, setImageFiles] = useState([]);

  const [price, setPrice] = useState(product?.price ?? "");
  const [lastPrice, setLastPrice] = useState(product?.lastPrice ?? "");
  const [stock, setStock] = useState(product?.stock ?? "");
  const [description, setDescription] = useState(
    product?.description || ""
  );

  const [loading, setLoading] = useState(false);

  const API_URL =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  // Redirect if no product was passed from the Products page.
  useEffect(() => {
    if (!product) {
      toast.error("Please select a product to edit.");
      navigate("/admin/products", { replace: true });
    }
  }, [product, navigate]);

  if (!product) return null;

  // Open file picker only when Add Images is clicked.
  const handleChooseImages = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    const validFiles = selectedFiles.filter((file) => {
      const validType = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ].includes(file.type);

      if (!validType) {
        toast.error(`${file.name}: Unsupported image format.`);
        return false;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name}: Image must be under 5MB.`);
        return false;
      }

      return true;
    });

    setImageFiles((previous) => [...previous, ...validFiles]);

    // Allows selecting the same image again later.
    e.target.value = "";
  };

  const removeExistingImage = (index) => {
    setExistingImages((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const removeNewImage = (index) => {
    setImageFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  async function handleSubmit(e) {
    e.preventDefault();

    if (!productName.trim()) {
      toast.error("Please enter a product name.");
      return;
    }

    if (
      price === "" ||
      lastPrice === "" ||
      stock === "" ||
      Number(price) <= 0 ||
      Number(lastPrice) <= 0 ||
      Number(stock) < 0
    ) {
      toast.error("Please enter valid price and stock values.");
      return;
    }

    if (Number(lastPrice) < Number(price)) {
      toast.error("Last price should not be lower than the current price.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login to continue.");
      return;
    }

    try {
      setLoading(true);

      // Upload only newly selected images.
      const uploadedImages = await Promise.all(
        imageFiles.map((file) => uploadMediaToSupabase(file))
      );

      // Preserve existing images and add newly uploaded images.
      const allImages = [...existingImages, ...uploadedImages];

      const productData = {
        productId,
        productName: productName.trim(),
        altNames: alternativeNames
          .split(",")
          .map((name) => name.trim())
          .filter(Boolean),
        images: allImages,
        price: Number(price),
        lastPrice: Number(lastPrice),
        stock: Number(stock),
        description: description.trim(),
      };

      const response = await axios.put(
        `${API_URL}/api/products/${product.productId}`,
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Product updated successfully!");
        navigate("/admin/products");
      } else {
        toast.error("Failed to update product.");
      }
    } catch (err) {
      console.error("Update product error:", err);

      toast.error(
        err.response?.data?.message ||
          "Unable to update product. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputStyle =
    "w-full rounded-xl border border-[#E8DAD2] bg-[#FCFAF8] px-4 py-3 text-sm text-[#3D302C] outline-none transition placeholder:text-[#A38B80] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10";

  const labelStyle =
    "mb-2 block text-sm font-semibold text-[#3D302C]";

  return (
    <div className="min-h-screen bg-[#F8F3EF] px-4 py-7 sm:px-6 lg:px-8">

      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9A765F] transition hover:text-[#3D302C]"
        >
          <FaArrowLeft />
          Back to Products
        </button>

        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B88978]">
            Crystal Beauty / Product Management
          </p>

          <h1 className="text-3xl font-bold text-[#3D302C] sm:text-4xl">
            Edit Product
          </h1>

          <p className="mt-2 text-sm text-[#806B62]">
            Update your product information, pricing and images.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Basic Information */}
          <section className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm sm:p-7">

            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-[#F8F3EF] p-3 text-[#B88978]">
                <FaBoxOpen size={20} />
              </div>

              <div>
                <h2 className="font-bold text-[#3D302C]">
                  Basic Information
                </h2>
                <p className="text-xs text-[#9A8176]">
                  General product details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className={labelStyle}>Product ID</label>

                <input
                  type="text"
                  value={productId}
                  disabled
                  className={`${inputStyle} cursor-not-allowed bg-[#F4EFEB] text-[#9A8176]`}
                />
              </div>

              <div>
                <label className={labelStyle}>Product Name *</label>

                <input
                  type="text"
                  placeholder="Enter product name"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className={inputStyle}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelStyle}>
                  Alternative Names
                </label>

                <input
                  type="text"
                  placeholder="Example: Face Cream, Moisturizer"
                  value={alternativeNames}
                  onChange={(e) =>
                    setAlternativeNames(e.target.value)
                  }
                  className={inputStyle}
                />

                <p className="mt-2 text-xs text-[#A38B80]">
                  Separate alternative names using commas.
                </p>
              </div>

              <div className="md:col-span-2">
                <label className={labelStyle}>Description *</label>

                <textarea
                  rows={5}
                  placeholder="Describe your beauty product..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={`${inputStyle} resize-y`}
                  required
                />
              </div>

            </div>
          </section>

          {/* Product Images */}
          <section className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm sm:p-7">

            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-[#F8F3EF] p-3 text-[#B88978]">
                <FaImage size={20} />
              </div>

              <div>
                <h2 className="font-bold text-[#3D302C]">
                  Product Images
                </h2>
                <p className="text-xs text-[#9A8176]">
                  Manage your existing and new images
                </p>
              </div>
            </div>

            {/* Existing Images */}
            {existingImages.length > 0 && (
              <div className="mb-6">
                <p className="mb-3 text-sm font-semibold text-[#3D302C]">
                  Current Images
                </p>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {existingImages.map((image, index) => (
                    <div
                      key={`${image}-${index}`}
                      className="group relative overflow-hidden rounded-xl border border-[#E8DAD2] bg-[#F8F3EF]"
                    >
                      <img
                        src={image}
                        alt={`Product ${index + 1}`}
                        className="object-cover w-full h-32"
                      />

                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        title="Remove image"
                        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#B66C59] shadow-md transition hover:bg-[#F9E8E3]"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* New Image Previews */}
            {imageFiles.length > 0 && (
              <div className="mb-6">
                <p className="mb-3 text-sm font-semibold text-[#3D302C]">
                  New Images
                </p>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {imageFiles.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="relative overflow-hidden rounded-xl border border-[#E8DAD2] bg-[#F8F3EF]"
                    >
                      <img
                        src={URL.createObjectURL(file)}
                        alt={file.name}
                        className="object-cover w-full h-32"
                      />

                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        title="Remove image"
                        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#B66C59] shadow-md"
                      >
                        <FaTimes />
                      </button>

                      <p className="truncate px-2 py-2 text-xs text-[#806B62]">
                        {file.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              onChange={handleImageChange}
              className="hidden"
            />

            {/* Explicit image picker button */}
            <button
              type="button"
              onClick={handleChooseImages}
              className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DCC5BA] bg-[#FCF9F7] px-5 py-8 text-center transition hover:border-[#B88978] hover:bg-[#F8F3EF]"
            >
              <FaCloudUploadAlt
                size={32}
                className="mb-3 text-[#B88978]"
              />

              <span className="text-sm font-semibold text-[#3D302C]">
                Add New Images
              </span>

              <span className="mt-2 text-xs text-[#9A8176]">
                Click here to select images from your device
              </span>

              <span className="mt-1 text-xs text-[#A38B80]">
                JPG, PNG or WEBP · Maximum 5MB per image
              </span>
            </button>

          </section>

          {/* Pricing and Inventory */}
          <section className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm sm:p-7">

            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl bg-[#F8F3EF] p-3 text-[#B88978]">
                <FaDollarSign size={20} />
              </div>

              <div>
                <h2 className="font-bold text-[#3D302C]">
                  Pricing & Inventory
                </h2>
                <p className="text-xs text-[#9A8176]">
                  Manage product pricing and stock
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

              <div>
                <label className={labelStyle}>Current Price ($) *</label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Last Price ($) *</label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={lastPrice}
                  onChange={(e) => setLastPrice(e.target.value)}
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Available Stock *</label>

                <input
                  type="number"
                  min="0"
                  step="1"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className={inputStyle}
                  required
                />
              </div>

            </div>

            {Number(lastPrice) > Number(price) && Number(price) > 0 && (
              <div className="mt-5 rounded-xl bg-[#F8F3EF] p-4">
                <p className="text-sm font-semibold text-[#9A765F]">
                  Customer Discount
                </p>

                <p className="mt-1 text-2xl font-bold text-[#B88978]">
                  {Math.round(
                    ((Number(lastPrice) - Number(price)) /
                      Number(lastPrice)) *
                      100
                  )}% OFF
                </p>
              </div>
            )}

          </section>

          {/* Bottom Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={() => navigate("/admin/products")}
              disabled={loading}
              className="rounded-xl border border-[#DCC5BA] px-6 py-3 text-sm font-semibold text-[#806B62] transition hover:bg-[#E8DAD2] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B88978] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#B88978]/20 transition hover:bg-[#9A765F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaSave />

              {loading ? "Updating Product..." : "Update Product"}
            </button>

          </div>

        </form>

        <p className="mt-8 text-center text-xs text-[#A38B80]">
          Crystal Beauty Admin Panel · Product Management
        </p>

      </div>
    </div>
  );
}
