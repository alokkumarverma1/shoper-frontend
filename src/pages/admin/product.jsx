
import React from "react";
import Navbar from "../reusable-pages/Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function Product() {

    const location = useLocation();
    const product = location.state;
    const navigate = useNavigate();

    if (!product) {
        toast.error("Product not found");
        navigate("/allProducts");
        return null;
    }

    return (
        <>
            <Navbar />

            <div className="product p-4 md:p-6 w-full mt-15 min-h-screen bg-gradient-to-br from-violet-50 via-white to-indigo-50">

                {/* Main Product Section */}
                <section className="top-head gap-6 p-4 md:p-6 min-h-80 flex flex-col md:flex-row rounded-2xl shadow-lg border border-violet-200 bg-white w-full">

                    {/* Product Image */}
                    <div className="img h-72 md:h-auto md:min-h-80 w-full md:w-80 shrink-0 rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 overflow-hidden p-2">
                        <img
                            src={product.imageUrl || `https://picsum.photos/600/600?random=${product.id}`}
                            alt={product.name}
                            className="h-full w-full object-cover rounded-xl"
                        />
                    </div>

                    {/* Product Details */}
                    <div className="left w-full flex flex-col gap-4">

                        {/* Category and Stock */}
                        <div className="flex flex-wrap items-center gap-2">

                            <span className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs font-semibold">
                                {product.category}
                            </span>

                            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">
                                {product.subCategory}
                            </span>

                           <div className=" rounded-xl px-3 py-1 rounded-full text-xs font-semibold bg-violet-50 border border-violet-100">
                            {product.status == "Pending" ? <p className="text-red-600">pending</p> : <p>"hh</p>}
                            </div>

                        </div>

                        {/* Name */}
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                {product.name}
                            </h1>
                            <p className="text-sm text-gray-500 mt-2">
                                Brand: <span className="font-semibold text-gray-700">{product.brand}</span>
                           </p>
                        </div>

                        {/* Pricing */}
                        <div className="bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-100 rounded-xl p-4">

                            <div className="flex flex-wrap items-center gap-3">

                                <span className="text-3xl font-bold text-violet-700">
                                    ₹{product.salePrice}
                                </span>

                                <span className="text-lg text-gray-400 line-through">
                                    ₹{product.regularPrice}
                                </span>

                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-bold">
                                    {product.discountPercentage ??
                                        (product.regularPrice > 0 ? Math.round(
                                                ((product.regularPrice - product.salePrice) /
                                                    product.regularPrice) * 100
                                            )
                                            : 0)}% OFF
                                </span>

                            </div>

                            <p className="text-xs text-gray-500 mt-2">
                                Inclusive of all applicable taxes
                            </p>

                        </div>

                        {/* Description */}
                        <div>
                            <h3 className="font-bold text-gray-800 mb-1">
                                Product Description
                            </h3>

                            <p className="text-sm text-gray-600 leading-6">
                                {product.description}
                            </p>
                        </div>

                        </div>
                </section>


                {/* Other Product Information */}
                <section className="other-data mt-7 flex flex-col gap-6">

                    {/* Additional Information */}
                    <div className="bg-white border border-violet-200 rounded-2xl p-5 md:p-6 shadow-md">

                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-gray-900">
                                Additional Information
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                More details about this product
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                            {[
                                ["Product ID", product.id],
                                ["Brand", product.brand],
                                ["Category", product.category],
                                ["Sub Category", product.subCategory],
                                ["Currency", product.currency],
                                ["Regular Price", `₹${product.regularPrice}`],
                                ["Sale Price", `₹${product.salePrice}`],
                                ["Availability", product.status ],
                                ["Stock Quantity", product.stock],
                                ["Stock Status", product.stockStatus],
                                ["Weight", `${product.weight} kg`]
                            ].map(([key, value], index) => (

                                <div
                                    key={index}
                                    className="p-4 rounded-xl bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-100 hover:border-violet-300 transition"
                                >
                                    <p className="text-xs font-medium text-gray-500">
                                        {key}
                                    </p>

                                    <p className="font-semibold text-gray-800 mt-1 capitalize break-words">
                                        {value ?? "N/A"}
                                    </p>
                                </div>

                            ))}

                        </div>
                    </div>


                    {/* Product Specifications */}
                    <div className="bg-white border border-violet-200 rounded-2xl p-5 md:p-6 shadow-md">

                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-gray-900">
                                Product Specifications
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Technical details and product features
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                            {product.specifications?.length > 0 ? (

                                product.specifications.map((item) => (

                                    <div
                                        key={item.id}
                                        className="p-4 rounded-xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100 hover:border-violet-300 hover:shadow-sm transition"
                                    >
                                        <p className="text-xs font-semibold text-violet-600 uppercase tracking-wide">
                                            {item.key}
                                        </p>

                                        <p className="font-bold text-gray-800 mt-2 capitalize">
                                            {item.data}
                                        </p>
                                    </div>

                                ))

                            ) : (
                                <p className="text-sm text-gray-500">
                                    No specifications available.
                                </p>
                            )}

                        </div>

                    </div>

                </section>

            </div>
        </>
    );
}
