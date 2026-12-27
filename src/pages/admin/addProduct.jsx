
import React, { useState } from "react";
import Navbar from "../reusable-pages/Navbar";
import { FaBox, FaTag, FaImage, FaTimes, FaStar, FaShieldAlt, FaCloudUploadAlt, FaCheckCircle } from "react-icons/fa";
import { AddNewProduct } from "../../sevice/produtctService";
import ResponceStatus from "../reusable-pages/ResponceStatus";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
    const [featured, setFeatured] = useState(false);
    const navigate = useNavigate();
    const [product, setProduct] = useState({
        name: "", description: "", category: "", brand: "", sku: "",
        regularPrice: "", salePrice: "", stock: "", status: "ACTIVE",
        weight: "", warranty: "", returnPolicy: "RETURNABLE",
    });

    const handleChange = (e) => {
        setProduct({...product, [e.target.name]: e.target.value});
    };


    // add product
    async function addProducts(e) {
        try{
        e.preventDefault();
        const res = await AddNewProduct(product);
        navigate("/result" , {state:{code:res.status , message:res.data}})
        }catch(error){
        navigate("/result", { state: { code: error.response?.status || 500, message: error.response?.data?.message || "Something went wrong" } });
        }
    }

    const inputStyle = "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100";
    const labelStyle = "mb-2 block text-sm font-medium text-gray-700";

    return (
        <>
            <Navbar />
            <form onSubmit={addProducts}>
                <div className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">Add New Product</h1>
                                <p className="mt-1 text-sm text-gray-500">Create and manage a new product in your store.</p>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span>Products</span>
                                <span>/</span>
                                <span className="font-semibold text-purple-600">Add Product</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
                            <div className="space-y-6 lg:col-span-2">
                                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                    <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                                        <div className="rounded-lg bg-purple-50 p-3 text-purple-600"><FaBox /></div>
                                        <div>
                                            <h2 className="font-semibold text-gray-800">Basic Information</h2>
                                            <p className="mt-1 text-xs text-gray-400">Enter your product details.</p>
                                        </div>
                                    </div>
                                    <div className="space-y-5">
                                        <div>
                                            <label className={labelStyle}>Product Name <span className="text-red-500">*</span></label>
                                            <input name="name" value={product.name} onChange={handleChange} type="text" required placeholder="Enter product name" className={inputStyle} />
                                        </div>
                                        <div>
                                            <label className={labelStyle}>Product Description <span className="text-red-500">*</span></label>
                                            <textarea name="description" value={product.description} onChange={handleChange} rows="5" required placeholder="Describe your product, its features and benefits..." className={`${inputStyle} resize-none`} />
                                            <p className="mt-1 text-right text-xs text-gray-400">{product.description.length} characters</p>
                                        </div>
                                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                            <div>
                                                <label className={labelStyle}>Category <span className="text-red-500">*</span></label>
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
                                                <label className={labelStyle}>Brand</label>
                                                <input name="brand" value={product.brand} onChange={handleChange} type="text" required placeholder="Enter brand name" className={inputStyle} />
                                            </div>
                                            <div>
                                                <label className={labelStyle}>SKU (Product Code)</label>
                                                <input name="sku" value={product.sku} onChange={handleChange} type="text" required placeholder="e.g. SHP-1001" className={inputStyle} />
                                            </div>
                                            <div>
                                                <label className={labelStyle}>Product Weight (kg)</label>
                                                <input name="weight" value={product.weight} onChange={handleChange} type="number" min="0" required placeholder="e.g. 0.5" className={inputStyle} />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                    <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                                        <div className="rounded-lg bg-purple-50 p-3 text-purple-600"><FaTag /></div>
                                        <div>
                                            <h2 className="font-semibold text-gray-800">Pricing & Inventory</h2>
                                            <p className="mt-1 text-xs text-gray-400">Set product price and available stock.</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label className={labelStyle}>Regular Price (₹) <span className="text-red-500">*</span></label>
                                            <input name="regularPrice" value={product.regularPrice} onChange={handleChange} type="number" min="0" required placeholder="0.00" className={inputStyle} />
                                        </div>
                                        <div>
                                            <label className={labelStyle}>Sale Price (₹)</label>
                                            <input name="salePrice" value={product.salePrice} onChange={handleChange} type="number" min="0" required placeholder="0.00" className={inputStyle} />
                                        </div>
                                        <div>
                                            <label className={labelStyle}>Stock Quantity <span className="text-red-500">*</span></label>
                                            <input name="stock" value={product.stock} onChange={handleChange} type="number" min="0" required placeholder="Enter available quantity" className={inputStyle} />
                                        </div>
                                        <div>
                                            <label className={labelStyle}>Product Status</label>
                                            <select name="status" value={product.status} onChange={handleChange} required className={inputStyle}>
                                                <option value="ACTIVE">Active</option>
                                                <option value="DRAFT">Draft</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="mt-5 rounded-lg bg-purple-50/70 p-4">
                                        <p className="text-xs leading-5 text-purple-700">Sale price should be lower than or equal to the regular price. Stock quantity determines product availability.</p>
                                    </div>
                                </div>

                                               
                                {/* other details */}
                                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                    <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                                        <div className="rounded-lg bg-purple-50 p-3 text-purple-600"><FaShieldAlt /></div>
                                        <div>
                                            <h2 className="font-semibold text-gray-800">Additional Details</h2>
                                            <p className="mt-1 text-xs text-gray-400">Add warranty and return information.</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                        <div>
                                            <label className={labelStyle}>Warranty</label>
                                            <select name="warranty" value={product.warranty} onChange={handleChange} required className={inputStyle}>
                                                <option value="">Select Warranty</option>
                                                <option value="NO_WARRANTY">No Warranty</option>
                                                <option value="6_MONTHS">6 Months</option>
                                                <option value="1_YEAR">1 Year</option>
                                                <option value="2_YEARS">2 Years</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className={labelStyle}>Return Policy</label>
                                            <select name="returnPolicy" value={product.returnPolicy} onChange={handleChange} required className={inputStyle}>
                                                <option value="RETURNABLE">Returnable</option>
                                                <option value="NON_RETURNABLE">Non-Returnable</option>
                                                <option value="REPLACEMENT_ONLY">Replacement Only</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="mt-6 flex items-center justify-between rounded-lg border border-gray-100 p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-lg bg-yellow-50 p-3 text-yellow-500"><FaStar /></div>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-700">Featured Product</p>
                                                <p className="mt-1 text-xs text-gray-400">Highlight this product on your store.</p>
                                            </div>
                                        </div>
                                        <button type="button" onClick={() => setFeatured(!featured)} className={`relative h-6 w-11 rounded-full transition ${featured ? "bg-purple-600" : "bg-gray-300"}`}>
                                            <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${featured ? "left-6" : "left-1"}`} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6 lg:sticky lg:top-6">
                                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                                    <h2 className="font-semibold text-gray-800">Publish Product</h2>
                                    <p className="mt-2 text-sm leading-6 text-gray-500">Review your product information before adding it to your store.</p>
                                    <div className="my-5 space-y-3 border-y border-gray-100 py-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500">Status</span>
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${product.status === "ACTIVE" ? "bg-green-50 text-green-600" : "bg-yellow-50 text-yellow-600"}`}>{product.status}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500">Featured</span>
                                            <span className="font-medium text-gray-700">{featured ? "Yes" : "No"}</span>
                                        </div>
                                    </div>
                                    <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 py-3 text-sm font-semibold text-white shadow-md shadow-purple-100 transition hover:bg-purple-700"><FaCheckCircle /> Add Product</button>
                                    <button type="button" className="mt-3 w-full rounded-lg border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition hover:border-purple-300 hover:bg-purple-50 hover:text-purple-600">Save as Draft</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}
