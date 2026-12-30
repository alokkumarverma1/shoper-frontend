
import React, { useState } from "react";
import Navbar from "../reusable-pages/Navbar";
import { FaBox, FaTag, FaShieldAlt, FaCheckCircle, FaPlus, FaTimes } from "react-icons/fa";
import { AddNewProduct } from "../../sevice/produtctService";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function AddProduct() {

    const navigate = useNavigate();

    const [product, setProduct] = useState({
        name: "", description: "", category: "", subCategory: "", brand: "",
        regularPrice: "", salePrice: "", stock: "", weight: "", warranty: "",
        returnPolicy: "RETURNABLE" , status: "Pending",
    });

    const [tags, setTags] = useState([]);
    const [tagInput, setTagInput] = useState("");
    const [specifications, setSpecifications] = useState([{ key: "", value: "" }]);

    const inputStyle = "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100";
    const labelStyle = "mb-1.5 block text-sm font-medium text-gray-700";

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const addTag = () => {
        const value = tagInput.trim();
        if (value && !tags.some(tag => tag.toLowerCase() === value.toLowerCase())) {
            setTags([...tags, value]);
        }
        setTagInput("");
    };

    const removeTag = (index) => {
        setTags(tags.filter((_, i) => i !== index));
    };

    const addSpecification = () => {
        setSpecifications([...specifications, { key: "", data: "" }]);
    };

    const updateSpecification = (index, field, value) => {
        setSpecifications(specifications.map((item, i) => i === index ? { ...item, [field]: value } : item));
    };

    const removeSpecification = (index) => {
        setSpecifications(specifications.filter((_, i) => i !== index));
    };

    async function addProducts(e) {
        e.preventDefault();

        const regularPrice = Number(product.regularPrice);
        const salePrice = product.salePrice === "" ? regularPrice : Number(product.salePrice);
        const stock = Number(product.stock);
        const weight = product.weight === "" ? 0 : Number(product.weight);

        if (regularPrice < 0 || salePrice < 0 || stock < 0 || weight < 0) {
            toast.error("Price, stock and weight cannot be negative.");
            return;
        }

        if (salePrice > regularPrice) {
            toast.error("Sale price cannot be greater than regular price.");
            return;
        }

        const specificationsData = specifications.filter(item => item.key.trim() && item.value.trim());
        const payload = {   ...product,
            regularPrice,
            salePrice,
            stock,
            weight,
            tags,
            specifications: specificationsData.map(item => ({
                key: item.key.trim(),
                value: item.data
            }))
        };

        try {
            await AddNewProduct(payload);
            toast.success("Product added successfully");
            navigate("/admin")
        } catch (error) {
            toast.error("Failed to add product");
        }
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-50 px-4 py-8 mt-15">
                <div className="mx-auto max-w-5xl">

                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-800">Add Product</h1>
                        <p className="mt-1 text-sm text-gray-500">Add complete product information to your store.</p>
                    </div>

                    <form onSubmit={addProducts} className="space-y-5">

                        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                            <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
                                <FaBox className="text-purple-600" />
                                <h2 className="font-semibold text-gray-800">Basic Information</h2>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className={labelStyle}>Product Name *</label>
                                    <input name="name" value={product.name} onChange={handleChange} required placeholder="Enter product name" className={inputStyle} />
                                </div>

                                <div>
                                    <label className={labelStyle}>Product Description *</label>
                                    <textarea name="description" value={product.description} onChange={handleChange} required rows="4" placeholder="Describe your product..." className={`${inputStyle} resize-none`} />
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className={labelStyle}>Category *</label>
                                        <select name="category" value={product.category} onChange={handleChange} required className={inputStyle}>
                                            <option value="">Select Category</option>
                                            <option value="ELECTRONICS">Electronics</option>
                                            <option value="FASHION">Fashion</option>
                                            <option value="HOME_LIVING">Home & Living</option>
                                            <option value="ACCESSORIES">Accessories</option>
                                            <option value="BEAUTY">Beauty</option>
                                            <option value="SPORTS">Sports</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelStyle}>Sub Category</label>
                                        <input name="subCategory" value={product.subCategory} onChange={handleChange} placeholder="e.g. Smartphones" className={inputStyle} />
                                    </div>

                                    <div>
                                        <label className={labelStyle}>Brand</label>
                                        <input name="brand" value={product.brand} onChange={handleChange} placeholder="Enter brand" className={inputStyle} />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                            <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
                                <FaTag className="text-purple-600" />
                                <h2 className="font-semibold text-gray-800">Pricing & Inventory</h2>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className={labelStyle}>Regular Price (₹) *</label>
                                    <input type="number" name="regularPrice" value={product.regularPrice} onChange={handleChange} min="0" step="0.01" required placeholder="1999" className={inputStyle} />
                                </div>

                                <div>
                                    <label className={labelStyle}>Sale Price (₹)</label>
                                    <input type="number" name="salePrice" value={product.salePrice} onChange={handleChange} min="0" step="0.01" placeholder="1499" className={inputStyle} />
                                </div>

                                <div>
                                    <label className={labelStyle}>Stock Quantity *</label>
                                    <input type="number" name="stock" value={product.stock} onChange={handleChange} min="0" step="1" required placeholder="Available quantity" className={inputStyle} />
                                </div>

                                <div>
                                    <label className={labelStyle}>Weight (kg)</label>
                                    <input type="number" name="weight" value={product.weight} onChange={handleChange} min="0" step="0.01" placeholder="0.5" className={inputStyle} />
                                </div>
                            </div>

                            <p className="mt-4 text-xs text-gray-500">Discount percentage and stock status will be generated automatically by the backend.</p>
                        </section>

                        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                            <div className="mb-5 border-b border-gray-100 pb-4">
                                <h2 className="font-semibold text-gray-800">Product Tags</h2>
                                <p className="mt-1 text-xs text-gray-500">Add keywords to help customers find your product.</p>
                            </div>

                            <div className="flex gap-2">
                                <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())} placeholder="Enter tag e.g. Wireless, Gaming" className={inputStyle} />
                                <button type="button" onClick={addTag} className="flex shrink-0 items-center gap-2 rounded-lg bg-purple-600 px-4 text-sm font-medium text-white hover:bg-purple-700">
                                    <FaPlus /> Add
                                </button>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {tags.map((tag, index) => (
                                    <span key={index} className="flex items-center gap-2 rounded-md bg-purple-50 px-3 py-2 text-sm text-purple-700">
                                        {tag}
                                        <button type="button" onClick={() => removeTag(index)} className="text-purple-500 hover:text-red-500">
                                            <FaTimes size={11} />
                                        </button>
                                    </span>
                                ))}
                                {!tags.length && <p className="text-xs text-gray-400">No tags added yet.</p>}
                            </div>
                        </section>

                        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
                                <div>
                                    <h2 className="font-semibold text-gray-800">Product Specifications</h2>
                                    <p className="mt-1 text-xs text-gray-500">Add technical details and product features.</p>
                                </div>
                                <button type="button" onClick={addSpecification} className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-600 hover:bg-purple-100">
                                    <FaPlus /> Add More
                                </button>
                            </div>

                            <div className="space-y-3">
                                {specifications.map((spec, index) => (
                                    <div key={index} className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_1fr_auto]">
                                        <input value={spec.key} onChange={(e) => updateSpecification(index, "key", e.target.value)} placeholder="Specification (e.g. Color)" className={inputStyle} />
                                        <input value={spec.value} onChange={(e) => updateSpecification(index, "value", e.target.value)} placeholder="Value (e.g. Black)" className={inputStyle} />
                                        <button type="button" onClick={() => removeSpecification(index)} disabled={specifications.length === 1} className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-30">
                                            <FaTimes />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
                            <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4">
                                <FaShieldAlt className="text-purple-600" />
                                <h2 className="font-semibold text-gray-800">Additional Details</h2>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className={labelStyle}>Warranty</label>
                                    <select name="warranty" value={product.warranty} onChange={handleChange} className={inputStyle}>
                                        <option value="">Select Warranty</option>
                                        <option value="NO_WARRANTY">No Warranty</option>
                                        <option value="6_MONTHS">6 Months</option>
                                        <option value="1_YEAR">1 Year</option>
                                        <option value="2_YEARS">2 Years</option>
                                    </select>
                                </div>

                                <div>
                                    <label className={labelStyle}>Return Policy</label>
                                    <select name="returnPolicy" value={product.returnPolicy} onChange={handleChange} className={inputStyle}>
                                        <option value="RETURNABLE">Returnable</option>
                                        <option value="NON_RETURNABLE">Non-Returnable</option>
                                        <option value="REPLACEMENT_ONLY">Replacement Only</option>
                                    </select>
                                </div>
                            </div>
                        </section>

                        <div className="flex justify-end pb-8">
                            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 sm:w-auto">
                                <FaCheckCircle /> Add Product
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </>
    );
}
