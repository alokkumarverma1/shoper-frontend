
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../reusable-pages/Navbar";
import {
    FaArrowLeft,
    FaBox,
    FaImage,
    FaUpload,
    FaTrash,
    FaSave
} from "react-icons/fa";

export default function EditProduct() {

    const location = useLocation();
    const navigate = useNavigate();

    const product = location.state;

    const [formData, setFormData] = useState({
        name: product?.name || "",
        description: product?.description || "",
        category: product?.category || "",
        subCategory: product?.subCategory || "",
        brand: product?.brand || "",
        sku: product?.sku || "",

        regularPrice: product?.regularPrice ?? "",
        salePrice: product?.salePrice ?? "",
        discountPercentage: product?.discountPercentage ?? "",

        stock: product?.stock ?? 0,
        stockStatus: product?.stockStatus || "IN_STOCK",
        status: product?.status || "Pending",

        weight: product?.weight ?? "",
        availability: product?.availability ?? true,

        currency: product?.currency || "INR"
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(product?.imageUrl || "");

    const [specifications, setSpecifications] = useState(
        product?.specifications || []
    );

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setImage(null);
        setPreview("");
    };

    const handleSpecification = (index, field, value) => {
        setSpecifications((prev) =>
            prev.map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            )
        );
    };

    const addSpecification = () => {
        setSpecifications((prev) => [
            ...prev,
            { key: "", data: "" }
        ]);
    };

    const removeSpecification = (index) => {
        setSpecifications((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const updatedProduct = {
            ...formData,
            id: product?.id,
            specifications
        };

        console.log("Updated Product:", updatedProduct);
        console.log("New Image:", image);

        // Yahan apni update product API call karna.
        // Image aur product data ko API ke according
        // FormData mein send karna hoga.
    };

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-slate-500">Product data not found.</p>
            </div>
        );
    }

    const inputStyle =
        "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition";

    const labelStyle =
        "block text-sm font-semibold text-slate-700 mb-2";

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[#faf9fd] pt-24 pb-12 px-4 sm:px-8">

                <div className="max-w-5xl mx-auto">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                        <div>
                            <button
                                onClick={() => navigate(-1)}
                                className="flex items-center gap-2 text-sm text-slate-500 hover:text-purple-600 mb-4"
                            >
                                <FaArrowLeft /> Back
                            </button>

                            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                                Edit Product
                            </h1>

                            <p className="text-sm text-slate-500 mt-2">
                                Update product information, pricing and inventory.
                            </p>
                        </div>

                        <span className="px-4 py-2 bg-purple-50 text-purple-600 rounded-xl text-sm font-semibold">
                            Product ID: #{product.id}
                        </span>

                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Basic Information */}
                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">

                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                    <FaBox />
                                </div>
                                <div>
                                    <h2 className="font-bold text-slate-800">Basic Information</h2>
                                    <p className="text-xs text-slate-400">Product details and description</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                <div>
                                    <label className={labelStyle}>Product Name</label>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={inputStyle}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className={labelStyle}>Brand</label>
                                    <input
                                        name="brand"
                                        value={formData.brand}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                <div>
                                    <label className={labelStyle}>Category</label>
                                    <input
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                <div>
                                    <label className={labelStyle}>Sub Category</label>
                                    <input
                                        name="subCategory"
                                        value={formData.subCategory}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                <div>
                                    <label className={labelStyle}>SKU</label>
                                    <input
                                        name="sku"
                                        value={formData.sku}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                <div>
                                    <label className={labelStyle}>Weight</label>
                                    <input
                                        type="number"
                                        name="weight"
                                        value={formData.weight}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className={labelStyle}>Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="4"
                                        className={inputStyle}
                                    />
                                </div>

                            </div>
                        </section>

                        {/* Product Image */}
                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">

                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <FaImage />
                                </div>
                                <div>
                                    <h2 className="font-bold text-slate-800">Product Image</h2>
                                    <p className="text-xs text-slate-400">Change or upload product image</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-6 items-start">

                                <div className="w-full sm:w-48 h-44 bg-slate-50 border border-dashed border-slate-300 rounded-xl overflow-hidden flex items-center justify-center">

                                    {preview ? (
                                        <img
                                            src={preview}
                                            alt="Product preview"
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <div className="text-center text-slate-400">
                                            <FaImage className="text-3xl mx-auto mb-2" />
                                            <p className="text-xs">No image available</p>
                                        </div>
                                    )}

                                </div>

                                <div className="flex-1">
                                    <label className={labelStyle}>Upload New Image</label>

                                    <label className="flex items-center justify-center gap-2 px-5 py-3 border border-purple-200 bg-purple-50 text-purple-600 rounded-xl text-sm font-semibold cursor-pointer hover:bg-purple-100 transition w-fit">
                                        <FaUpload />
                                        Choose Image

                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImage}
                                            className="hidden"
                                        />
                                    </label>

                                    <p className="text-xs text-slate-400 mt-3">
                                        Upload JPG, PNG or WEBP image.
                                    </p>

                                    {preview && (
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="flex items-center gap-2 text-red-500 text-sm mt-4 hover:text-red-700"
                                        >
                                            <FaTrash /> Remove Image
                                        </button>
                                    )}

                                </div>

                            </div>
                        </section>

                        {/* Pricing */}
                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">

                            <h2 className="font-bold text-slate-800 mb-6">Pricing Information</h2>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                                {[
                                    ["Regular Price", "regularPrice"],
                                    ["Sale Price", "salePrice"],
                                    ["Discount (%)", "discountPercentage"]
                                ].map(([label, name]) => (
                                    <div key={name}>
                                        <label className={labelStyle}>{label}</label>
                                        <input
                                            type="number"
                                            name={name}
                                            value={formData[name]}
                                            onChange={handleChange}
                                            className={inputStyle}
                                            min="0"
                                        />
                                    </div>
                                ))}

                            </div>
                        </section>

                        {/* Inventory & Status */}
                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">

                            <h2 className="font-bold text-slate-800 mb-6">Inventory & Status</h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                <div>
                                    <label className={labelStyle}>Available Stock</label>
                                    <input
                                        type="number"
                                        name="stock"
                                        value={formData.stock}
                                        onChange={handleChange}
                                        className={inputStyle}
                                        min="0"
                                    />
                                </div>

                                <div>
                                    <label className={labelStyle}>Stock Status</label>
                                    <select
                                        name="stockStatus"
                                        value={formData.stockStatus}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    >
                                        <option value="IN_STOCK">In Stock</option>
                                        <option value="LOW_STOCK">Low Stock</option>
                                        <option value="OUT_OF_STOCK">Out of Stock</option>
                                    </select>
                                </div>

                                <div>
                                    <label className={labelStyle}>Product Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="ACTIVE">Active</option>
                                        <option value="INACTIVE">Inactive</option>
                                        <option value="REJECTED">Rejected</option>
                                    </select>
                                </div>

                                <div className="flex items-center gap-3 pt-7">
                                    <input
                                        type="checkbox"
                                        name="availability"
                                        checked={formData.availability}
                                        onChange={handleChange}
                                        className="w-4 h-4 accent-purple-600"
                                    />
                                    <label className="text-sm font-medium text-slate-700">
                                        Product Available
                                    </label>
                                </div>

                            </div>
                        </section>

                        {/* Specifications */}
                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">

                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-bold text-slate-800">Product Specifications</h2>

                                <button
                                    type="button"
                                    onClick={addSpecification}
                                    className="text-sm font-semibold text-purple-600 hover:text-purple-800"
                                >
                                    + Add Specification
                                </button>
                            </div>

                            <div className="space-y-3">

                                {specifications.map((item, index) => (
                                    <div key={item.id ?? index} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3">

                                        <input
                                            value={item.key || ""}
                                            onChange={(e) => handleSpecification(index, "key", e.target.value)}
                                            placeholder="Specification name"
                                            className={inputStyle}
                                        />

                                        <input
                                            value={item.data || ""}
                                            onChange={(e) => handleSpecification(index, "data", e.target.value)}
                                            placeholder="Specification value"
                                            className={inputStyle}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => removeSpecification(index)}
                                            className="px-4 py-3 text-red-500 bg-red-50 rounded-xl hover:bg-red-100"
                                        >
                                            <FaTrash />
                                        </button>

                                    </div>
                                ))}

                                {specifications.length === 0 && (
                                    <p className="text-sm text-slate-400">
                                        No specifications added yet.
                                    </p>
                                )}

                            </div>
                        </section>

                        {/* Submit */}
                        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">

                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="px-7 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 shadow-lg shadow-purple-100"
                            >
                                <FaSave /> Save Changes
                            </button>

                        </div>

                    </form>
                </div>
            </main>
        </>
    );
}
