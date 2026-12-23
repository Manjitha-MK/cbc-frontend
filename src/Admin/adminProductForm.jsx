import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Package,
  ImagePlus,
  X,
  Upload,
  Tag,
  Boxes,
  FileText,
  Sparkles,
  LoaderCircle,
  Check,
} from "lucide-react";

import uploadMediaToSupabase from "../Utils/mediaUpload";

export default function AddProductForm() {
  const [productId, setProductId] = useState("");
  const [productName, setProductName] = useState("");
  const [alternativeNames, setAlternativeNames] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [price, setPrice] = useState("");
  const [lastPrice, setLastPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const inputStyle =
    "w-full rounded-xl border border-[#E8DAD2] bg-[#FFFCFA] px-4 py-3 text-sm text-[#3D302C] placeholder:text-[#B7A49A] outline-none transition focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10";

  const labelStyle =
    "mb-2 block text-sm font-medium text-[#5C4840]";

  function handleImageChange(e) {
    const selectedFiles = Array.from(e.target.files || []);
    const validFiles = selectedFiles.filter((file) => {
      const isValidType = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/jpg",
      ].includes(file.type);

      const isValidSize = file.size <= 5 * 1024 * 1024;

      if (!isValidType) {
        toast.error(`${file.name}: Only JPG, PNG and WEBP are allowed`);
      } else if (!isValidSize) {
        toast.error(`${file.name}: Image must be smaller than 5MB`);
      }

      return isValidType && isValidSize;
    });

    setImageFiles((prev) => [...prev, ...validFiles]);
    e.target.value = "";
  }

  function removeImage(index) {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (
      !productId.trim() ||
      !productName.trim() ||
      !price ||
      !lastPrice ||
      !stock ||
      !description.trim()
    ) {
      toast.error("Please complete all required fields");
      return;
    }

    if (
      Number(price) <= 0 ||
      Number(lastPrice) < 0 ||
      Number(stock) < 0 ||
      !Number.isFinite(Number(price)) ||
      !Number.isFinite(Number(lastPrice)) ||
      !Number.isFinite(Number(stock))
    ) {
      toast.error("Please enter valid price and stock values");
      return;
    }

    if (imageFiles.length === 0) {
      toast.error("Please upload at least one product image");
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("Please login again");
        navigate("/admin/login");
        return;
      }

      // Upload images to Supabase Storage
      const imgUrls = await Promise.all(
        imageFiles.map((file) => uploadMediaToSupabase(file))
      );

      if (imgUrls.some((url) => !url)) {
        throw new Error("One or more images failed to upload");
      }

      // Prepare product data
      const product = {
        productId: productId.trim(),
        productName: productName.trim(),
        altNames: alternativeNames
          .split(",")
          .map((name) => name.trim())
          .filter(Boolean),
        images: imgUrls,
        price: Number(price),
        lastPrice: Number(lastPrice),
        stock: Number(stock),
        description: description.trim(),
      };

      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/products/`,
        product,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Product added successfully!");
        navigate("/admin/products");
      }
    } catch (err) {
      console.error("Product creation error:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "An unexpected error occurred";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F3EF] px-4 py-6 sm:px-6 lg:px-10">

      {/* Page Header */}
      <div className="max-w-6xl mx-auto">

        <button
          onClick={() => navigate("/admin/products")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-[#806B62] transition hover:text-[#B88978]"
        >
          <ArrowLeft size={17} />
          Back to Products
        </button>

        <div className="flex flex-col justify-between gap-4 mb-8 sm:flex-row sm:items-center">

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={17} className="text-[#B88978]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88978]">
                Product Management
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[#3D302C] sm:text-4xl">
              Add New Product
            </h1>

            <p className="mt-2 text-sm text-[#9A8176]">
              Add a beautiful new product to your Crystal Beauty collection.
            </p>
          </div>

          <div className="hidden h-14 w-14 items-center justify-center rounded-2xl border border-[#E8DAD2] bg-white text-[#B88978] shadow-sm sm:flex">
            <Package size={27} strokeWidth={1.5} />
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

            {/* Main Form */}
            <div className="space-y-6 lg:col-span-2">

              {/* Basic Information */}
              <section className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm sm:p-7">

                <div className="mb-6 flex items-center gap-3 border-b border-[#F0E7E2] pb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                    <FileText size={20} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-[#3D302C]">
                      Basic Information
                    </h2>
                    <p className="text-xs text-[#A38B80]">
                      Product identification and details
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelStyle}>
                      Product ID <span className="text-[#B88978]">*</span>
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. CB001"
                      className={inputStyle}
                      value={productId}
                      onChange={(e) => setProductId(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Product Name <span className="text-[#B88978]">*</span>
                    </label>

                    <input
                      type="text"
                      placeholder="Enter product name"
                      className={inputStyle}
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelStyle}>
                      Alternative Names
                    </label>

                    <input
                      type="text"
                      placeholder="e.g. Face Cream, Moisturizer, Skin Cream"
                      className={inputStyle}
                      value={alternativeNames}
                      onChange={(e) => setAlternativeNames(e.target.value)}
                    />

                    <p className="mt-2 text-xs text-[#A38B80]">
                      Separate alternative names using commas.
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelStyle}>
                      Product Description <span className="text-[#B88978]">*</span>
                    </label>

                    <textarea
                      rows={5}
                      placeholder="Describe your product, its benefits and features..."
                      className={`${inputStyle} resize-none`}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />

                    <p className="mt-2 text-right text-xs text-[#A38B80]">
                      {description.length} characters
                    </p>
                  </div>

                </div>
              </section>

              {/* Pricing */}
              <section className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm sm:p-7">

                <div className="mb-6 flex items-center gap-3 border-b border-[#F0E7E2] pb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                    <Tag size={20} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-[#3D302C]">
                      Pricing Details
                    </h2>
                    <p className="text-xs text-[#A38B80]">
                      Set your product prices
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelStyle}>
                      Selling Price <span className="text-[#B88978]">*</span>
                    </label>

                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#9A765F]">
                        Rs.
                      </span>

                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        placeholder="0.00"
                        className={`${inputStyle} pl-14`}
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Last Price <span className="text-[#B88978]">*</span>
                    </label>

                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#9A765F]">
                        Rs.
                      </span>

                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        className={`${inputStyle} pl-14`}
                        value={lastPrice}
                        onChange={(e) => setLastPrice(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                </div>

                {Number(lastPrice) > Number(price) && Number(price) > 0 && (
                  <div className="mt-5 rounded-xl bg-[#F8F3EF] p-4">
                    <p className="text-xs font-medium text-[#806B62]">
                      Discount preview
                    </p>

                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-lg font-semibold text-[#B88978]">
                        {Math.round(
                          ((Number(lastPrice) - Number(price)) /
                            Number(lastPrice)) *
                            100
                        )}% OFF
                      </span>

                      <span className="text-sm text-[#9A8176]">
                        Save Rs.{" "}
                        {(Number(lastPrice) - Number(price)).toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}
              </section>

              {/* Inventory */}
              <section className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm sm:p-7">

                <div className="mb-6 flex items-center gap-3 border-b border-[#F0E7E2] pb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                    <Boxes size={20} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-[#3D302C]">
                      Inventory
                    </h2>
                    <p className="text-xs text-[#A38B80]">
                      Manage available product quantity
                    </p>
                  </div>
                </div>

                <div className="max-w-sm">
                  <label className={labelStyle}>
                    Available Stock <span className="text-[#B88978]">*</span>
                  </label>

                  <input
                    type="number"
                    min="0"
                    step="1"
                    placeholder="Enter available quantity"
                    className={inputStyle}
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                  />

                  <p className="mt-2 text-xs text-[#A38B80]">
                    Number of units currently available.
                  </p>
                </div>
              </section>

            </div>

            {/* Right Column */}
            <div className="space-y-6">

              {/* Image Upload */}
              <section className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm sm:p-6">

                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                    <ImagePlus size={20} />
                  </div>

                  <div>
                    <h2 className="font-semibold text-[#3D302C]">
                      Product Images
                    </h2>
                    <p className="text-xs text-[#A38B80]">
                      Upload product photos
                    </p>
                  </div>
                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DCC8BD] bg-[#FFFCFA] px-4 py-8 text-center transition hover:border-[#B88978] hover:bg-[#F8F3EF]">

                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F0E5DF] text-[#B88978]">
                    <Upload size={22} />
                  </div>

                  <span className="text-sm font-semibold text-[#5C4840]">
                    Click to upload images
                  </span>

                  <span className="mt-2 text-xs text-[#A38B80]">
                    JPG, PNG or WEBP
                  </span>

                  <span className="mt-1 text-xs text-[#B7A49A]">
                    Maximum 5MB per image
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </label>

                {imageFiles.length > 0 && (
                  <div className="mt-5">

                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-medium text-[#5C4840]">
                        Selected Images
                      </p>

                      <span className="rounded-full bg-[#F8F3EF] px-3 py-1 text-xs font-medium text-[#B88978]">
                        {imageFiles.length} selected
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {imageFiles.map((file, index) => (
                        <div
                          key={`${file.name}-${index}`}
                          className="group relative aspect-square overflow-hidden rounded-xl border border-[#E8DAD2] bg-[#F8F3EF]"
                        >
                          <img
                            src={URL.createObjectURL(file)}
                            alt={file.name}
                            className="object-cover w-full h-full"
                          />

                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#8C5E50] shadow transition hover:bg-[#B88978] hover:text-white"
                            aria-label="Remove image"
                          >
                            <X size={15} />
                          </button>

                          <div className="absolute inset-x-0 bottom-0 px-2 py-2 text-xs text-white truncate bg-black/40">
                            {file.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <p className="mt-4 text-xs leading-5 text-[#A38B80]">
                  Your images will be uploaded to Supabase Storage when you
                  submit the product.
                </p>
              </section>

              {/* Product Summary */}
              <section className="rounded-2xl border border-[#E8DAD2] bg-[#F1E6E0] p-5 sm:p-6">

                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={17} className="text-[#9A765F]" />
                  <h3 className="font-semibold text-[#3D302C]">
                    Product Summary
                  </h3>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#806B62]">Product</span>
                    <span className="max-w-[60%] truncate font-medium text-[#3D302C]">
                      {productName || "Not entered"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#806B62]">Selling Price</span>
                    <span className="font-medium text-[#3D302C]">
                      {price ? `Rs. ${Number(price).toLocaleString()}` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#806B62]">Stock</span>
                    <span className="font-medium text-[#3D302C]">
                      {stock || "—"} units
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#806B62]">Images</span>
                    <span className="font-medium text-[#3D302C]">
                      {imageFiles.length} selected
                    </span>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#DCC8BD] pt-4">
                  <div className="flex items-center gap-2 text-xs text-[#806B62]">
                    <Check size={15} className="text-[#9A765F]" />
                    Ready to add to your collection
                  </div>
                </div>
              </section>

              {/* Actions */}
              <div className="space-y-3">

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B88978] px-6 py-4 text-sm font-semibold text-white shadow-md shadow-[#B88978]/20 transition hover:bg-[#9F7162] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Uploading & Saving...
                    </>
                  ) : (
                    <>
                      <Check size={18} />
                      Add Product
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/admin/products")}
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-[#DCC8BD] bg-white px-6 py-3 text-sm font-medium text-[#806B62] transition hover:bg-[#F8F3EF] disabled:opacity-50"
                >
                  Cancel
                </button>

              </div>

            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
