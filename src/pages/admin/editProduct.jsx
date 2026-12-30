
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../reusable-pages/Navbar";
import { FaArrowLeft, FaBox, FaImage, FaUpload, FaTrash, FaSave } from "react-icons/fa";
import DeleteProduct, { UpdateProduct } from "../../sevice/produtctService";
import { toast } from "sonner";

export default function EditProduct() {
    const location = useLocation();
    const navigate = useNavigate();
    const product = location.state;

    const [formData, setFormData] = useState({
        id: product?.id || null,
        name: product?.name || "",
        status: product?.status || "Pending",
        description: product?.description || "",
        category: product?.category || "",
        subCategory: product?.subCategory || "",
        brand: product?.brand || "",
        regularPrice: product?.regularPrice ?? "",
        salePrice: product?.salePrice ?? "",
        stock: product?.stock ?? 0,
        weight: product?.weight ?? "",
        warranty: product?.warranty || "",
        returnPolicy: product?.returnPolicy || "",
        tags: product?.tags || []
    });
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(product?.imageUrl || "");
    const [specifications, setSpecifications] = useState(product?.specifications || []);
    const [tagInput, setTagInput] = useState("");
    const [loading, setLoading] = useState(false);

    const inputStyle = "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition";
    const labelStyle = "block text-sm font-semibold text-slate-700 mb-2";

    const discountPercentage = formData.regularPrice > 0 && formData.salePrice >= 0
        ? Math.round(((formData.regularPrice - formData.salePrice) / formData.regularPrice) * 100)
        : 0;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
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

    const addSpecification = () => {
        setSpecifications((prev) => [...prev, { key: "", data: "" }]);
    };

    const handleSpecification = (index, name, value) => {
        setSpecifications((prev) => prev.map((item, id) => id === index ? { ...item, [name]: value } : item));
    };

    const removeSpecification = (index) => {
        setSpecifications((prev) => prev.filter((_, i) => i !== index));
    };

    const addTag = () => {
        const tag = tagInput.trim();
        if (tag && !formData.tags.includes(tag)) {
            setFormData({ ...formData, tags: [...formData.tags, tag] });
        }
        setTagInput("");
    };

    const removeTag = (tag) => {
        setFormData({ ...formData, tags: formData.tags.filter((item) => item !== tag) });
    };

    const DeleteP = async()=>{
    try{
        const res = await DeleteProduct(product.id)
        console.log(res);
        toast.success("delete success");
    }catch(error){
        console.log(error.message);
        toast.error(error.message);
    }


    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const updatedProduct = { ...formData, specifications };
            const res = await UpdateProduct(updatedProduct, image);
            toast.success("update success");
            navigate("/admin")
        } catch (error) {
            toast.error(error.status, { description: error.message });
            console.error("Product update failed:", error);
        } finally {
            setLoading(false);
        }
    };

    if (!product) {
        return <div className="min-h-screen flex items-center justify-center"><p className="text-slate-500">Product data not found.</p></div>;
    }

    const categories = [
        "Electronics",
        "Mobiles & Accessories",
        "Computers & Laptops",
        "Fashion",
        "Men's Fashion",
        "Women's Fashion",
        "Kids' Fashion",
        "Footwear",
        "Watches",
        "Jewellery & Accessories",
        "Home & Kitchen",
        "Furniture",
        "Home Decor",
        "Beauty & Personal Care",
        "Health & Wellness",
        "Grocery & Food",
        "Books & Stationery",
        "Toys & Games",
        "Sports & Fitness",
        "Automotive",
        "Baby Products",
        "Pet Supplies",
        "Musical Instruments",
        "Office Supplies",
        "Garden & Outdoor",
        "Travel & Luggage",
        "Other"
    ];

    const warranties = [
        "No Warranty",
        "7 Days Warranty",
        "15 Days Warranty",
        "30 Days Warranty",
        "3 Months Warranty",
        "6 Months Warranty",
        "1 Year Warranty",
        "2 Years Warranty",
        "3 Years Warranty",
        "5 Years Warranty",
        "10 Years Warranty",
        "Lifetime Warranty",
        "Manufacturer Warranty",
        "Seller Warranty"
    ];

    const returnPolicies = [
        "No Return",
        "7 Days Return",
        "10 Days Return",
        "15 Days Return",
        "30 Days Return",
        "7 Days Replacement",
        "10 Days Replacement",
        "15 Days Replacement",
        "30 Days Replacement",
        "Replacement Only",
        "Refund Only",
        "Refund & Replacement",
        "Exchange Only",
        "Manufacturer Return Policy"
    ];

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-[#faf9fd] pt-24 pb-12 px-4 sm:px-8">
                <div className="max-w-5xl mx-auto">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                        <div>
                            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-purple-600 mb-4"><FaArrowLeft /> Back</button>
                            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Edit Product</h1>
                            <p className="text-sm text-slate-500 mt-2">Update product information, pricing and inventory.</p>
                        </div>
                        <span className="px-4 py-2 bg-purple-50 text-purple-600 rounded-xl text-sm font-semibold">Product ID: #{product.id}</span>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center"><FaBox /></div>
                                <div>
                                    <h2 className="font-bold text-slate-800">Basic Information</h2>
                                    <p className="text-xs text-slate-400">Product details and description</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className={labelStyle}>Product Name</label>
                                    <input name="name" value={formData.name} onChange={handleChange} className={inputStyle} required />
                                </div>

                                <div>
                                    <label className={labelStyle}>Brand</label>
                                    <input name="brand" value={formData.brand} onChange={handleChange} className={inputStyle} />
                                </div>

                                <div>
                                    <label className={labelStyle}>Category</label>
                                    <select name="category" value={formData.category} onChange={handleChange} className={inputStyle}>
                                        <option value="">Select Category (Optional)</option>
                                        {!categories.includes(formData.category) && formData.category && <option value={formData.category}>{formData.category}</option>}
                                        {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className={labelStyle}>Sub Category</label>
                                    <input name="subCategory" value={formData.subCategory} onChange={handleChange} className={inputStyle} placeholder="Enter sub category" />
                                </div>

                                <div>
                                    <label className={labelStyle}>Weight</label>
                                    <input type="number" name="weight" value={formData.weight} onChange={handleChange} className={inputStyle} min="0" />
                                </div>

                                <div>
                                    <label className={labelStyle}>Warranty (Optional)</label>
                                    <select name="warranty" value={formData.warranty} onChange={handleChange} className={inputStyle}>
                                        <option value="">Select Warranty (Optional)</option>
                                        {!warranties.includes(formData.warranty) && formData.warranty && <option value={formData.warranty}>{formData.warranty}</option>}
                                        {warranties.map((warranty) => <option key={warranty} value={warranty}>{warranty}</option>)}
                                    </select>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className={labelStyle}>Return Policy (Optional)</label>
                                    <select name="returnPolicy" value={formData.returnPolicy} onChange={handleChange} className={inputStyle}>
                                        <option value="">Select Return Policy (Optional)</option>
                                        {!returnPolicies.includes(formData.returnPolicy) && formData.returnPolicy && <option value={formData.returnPolicy}>{formData.returnPolicy}</option>}
                                        {returnPolicies.map((policy) => <option key={policy} value={policy}>{policy}</option>)}
                                    </select>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className={labelStyle}>Description</label>
                                    <textarea name="description" value={formData.description} onChange={handleChange} rows="4" className={inputStyle} />
                                </div>
                            </div>
                        </section>

                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"><FaImage /></div>
                                <div>
                                    <h2 className="font-bold text-slate-800">Product Image</h2>
                                    <p className="text-xs text-slate-400">Change or upload product image</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-6 items-start">
                                <div className="w-full sm:w-48 h-44 bg-slate-50 border border-dashed border-slate-300 rounded-xl overflow-hidden flex items-center justify-center">
                                    {preview ? <img src={preview} alt="Product preview" className="w-full h-full object-contain" /> : <div className="text-center text-slate-400"><FaImage className="text-3xl mx-auto mb-2" /><p className="text-xs">No image available</p></div>}
                                </div>

                                <div className="flex-1">
                                    <label className={labelStyle}>Upload New Image</label>
                                    <label className="flex items-center justify-center gap-2 px-5 py-3 border border-purple-200 bg-purple-50 text-purple-600 rounded-xl text-sm font-semibold cursor-pointer hover:bg-purple-100 transition w-fit">
                                        <FaUpload /> Choose Image
                                        <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
                                    </label>
                                    <p className="text-xs text-slate-400 mt-3">Upload JPG, PNG or WEBP image.</p>
                                    {preview && <button type="button" onClick={removeImage} className="flex items-center gap-2 text-red-500 text-sm mt-4 hover:text-red-700"><FaTrash /> Remove Image</button>}
                                </div>
                            </div>
                        </section>

                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">
                            <h2 className="font-bold text-slate-800 mb-6">Pricing Information</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                <div>
                                    <label className={labelStyle}>Regular Price</label>
                                    <input type="number" name="regularPrice" value={formData.regularPrice} onChange={handleChange} className={inputStyle} min="0" required />
                                </div>
                                <div>
                                    <label className={labelStyle}>Sale Price</label>
                                    <input type="number" name="salePrice" value={formData.salePrice} onChange={handleChange} className={inputStyle} min="0" required />
                                </div>
                                <div>
                                    <label className={labelStyle}>Discount (%)</label>
                                    <input type="number" value={discountPercentage} className={`${inputStyle} bg-slate-50`} readOnly />
                                </div>
                            </div>
                        </section>

                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">
                            <h2 className="font-bold text-slate-800 mb-6">Inventory Information</h2>
                            <div>
                                <label className={labelStyle}>Available Stock</label>
                                <input type="number" name="stock" value={formData.stock} onChange={handleChange} className={inputStyle} min="0" required />
                            </div>
                        </section>

                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">
                            <h2 className="font-bold text-slate-800 mb-6">Product Tags</h2>
                            <div className="flex gap-3">
                                <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())} placeholder="Enter product tag" className={inputStyle} />
                                <button type="button" onClick={addTag} className="px-5 py-3 bg-purple-600 text-white rounded-xl text-sm font-semibold">Add</button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {formData.tags.map((tag, index) => <span key={index} className="flex items-center gap-2 px-3 py-2 bg-purple-50 text-purple-700 rounded-lg text-sm">{tag}<button type="button" onClick={() => removeTag(tag)}><FaTrash className="text-xs text-red-500" /></button></span>)}
                            </div>
                        </section>

                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-bold text-slate-800">Product Specifications</h2>
                                <button type="button" onClick={addSpecification} className="text-sm font-semibold text-purple-600 hover:text-purple-800">+ Add Specification</button>
                            </div>
                            <div className="space-y-3">
                                {specifications.map((item, index) => <div key={index} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3">
                                    <input value={item.key} onChange={(e) => handleSpecification(index, "key", e.target.value)} placeholder="Specification name" className={inputStyle} />
                                    <input value={item.data} onChange={(e) => handleSpecification(index, "data", e.target.value)} placeholder="Specification value" className={inputStyle} />
                                    <button type="button" onClick={() => removeSpecification(index)} className="px-4 py-3 text-red-500 bg-red-50 rounded-xl hover:bg-red-100"><FaTrash /></button>
                                </div>)}
                                {specifications.length === 0 && <p className="text-sm text-slate-400">No specifications added yet.</p>}
                            </div>
                        </section>
                        <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-7 shadow-sm">
                                <h2 className="font-bold text-slate-800 mb-6">Product Status</h2>

                                <div>
                              <label className={labelStyle}>Select Product Status</label>
                              <select name="status" value={formData.status} onChange={handleChange} className={inputStyle}>
                                    <option value="Pending">Pending</option>
                                    <option value="Active">Active</option>
                              </select>
                              <p className="text-xs text-slate-400 mt-2">Pending products will not be available to customers.</p>
                              </div>
                        </section>

                        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
                            <button type="button" onClick={() => navigate(-1)} className="px-7 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:bg-slate-50">Cancel</button>
                            <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 shadow-lg shadow-purple-100 disabled:opacity-50">
                                <FaSave /> {loading ? "Updating..." : "Save Changes"}
                            </button>
                            <button onClick={DeleteP} className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-red-300 text-white text-sm font-semibold hover:bg-red-500 shadow-lg shadow-purple-100 disabled:opacity-50">Delete</button>
                        </div>
                        

                    </form>
                </div>
            </main>
        </>
    );
}
