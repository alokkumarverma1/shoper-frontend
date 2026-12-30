
import React, { useState } from "react";
import Navbar from "../reusable-pages/Navbar";
import { FaClock, FaCheckCircle, FaPlus, FaBan } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaTrash, FaBox, FaEdit, FaEye } from "react-icons/fa";

export function AllProduct() {

    const navigate = useNavigate();
    const location = useLocation();
    const product = Array.isArray(location.state) ? location.state : [];

    const [selected, setSelected] = useState("Active");

    const activeProduct = product.filter(data => data.status === "Active" && Number(data.stock) > 0);
    const pendingProduct = product.filter(data => data.status === "Pending" && Number(data.stock) > 0);
    const outOfStockProduct = product.filter(data => Number(data.stock) <= 0);

    const selectedProducts = selected === "Active" ? activeProduct : selected === "Pending" ? pendingProduct : selected === "OutOfStock" ? outOfStockProduct : product;
      
const ProductCard = ({ product }) => {
    const actualPrice = product.regularPrice ?? 0;
    const currentPrice = product.salePrice ?? actualPrice;
    const discount = actualPrice > currentPrice ? Math.round(((actualPrice - currentPrice) / actualPrice) * 100) : 0;

    return (
        <>
            <div className="product-card border flex gap-3 rounded-2xl p-2 border-purple-200 h-35 shadow-sm hover:shadow-md hover:border-purple-400 transition-all duration-300 bg-white">
                <div className="data-1 h-30 w-30 rounded-2xl shadow-sm overflow-hidden bg-gray-50 shrink-0">
                    <div className="img h-full w-full">
                        <img src={product.imageUrl} className="h-full w-full rounded-2xl object-cover" alt={product.name} />
                    </div>
                </div>
                <div className="data-2 w-full flex flex-col justify-between h-full min-w-0">
                    <div className="space-y-1">
                        <p className="font-bold text-gray-800 truncate">{product.name}</p>
                        <p className="flex items-center gap-2 text-sm">
                            <span className="font-bold text-gray-900">₹{currentPrice}</span>
                            {actualPrice > currentPrice && <span className="text-gray-400 line-through text-xs">₹{actualPrice}</span>}
                            {discount > 0 && <span className="text-green-600 text-xs font-semibold">{discount}% OFF</span>}
                        </p>
                        <p className="text-xs text-gray-500">Stock: <span className="font-semibold text-gray-700">{product.stock}</span></p>
                        <p className="text-xs">Status: <span className={`font-semibold ${product.status === "Active" ? "text-green-600" : "text-orange-500"}`}>{product.status}</span></p>
                    </div>
                    <div className="flex gap-5 border border-purple-100 rounded-lg justify-center items-center w-full h-7 bg-purple-50">
                     <Link to={"/editProduct"} state={product}>   <button className="text-blue-600 hover:text-blue-800 hover:scale-110 transition" title="Edit"><FaEdit /></button></Link>              
                     <Link to={"/productDetails"} state={product}>  <button className="text-green-600 hover:text-green-800 hover:scale-110 transition" title="View"><FaEye /></button></Link>
                    </div>
                </div>
            </div>
        </>
    );
};


    const CategoryCard = ({ title, count, icon, type, color, bg }) => (
    <button onClick={() => setSelected(type)} className={`min-w-0 w-full text-left rounded-xl border border-purple-300 shadow-purple-100 hover:border-purple-400 sm:p-5 transition-all hover:shadow-md ${selected === type ? `border-${color}-500 ${bg} shadow-md` : "border-gray-100 bg-white hover:border-purple-200"}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="min-w-0 text-center sm:text-left">
                <p className="text-[10px] sm:text-sm font-semibold text-gray-500 leading-tight">{title}</p>
                <h2 className="text-xl sm:text-3xl font-bold text-gray-800 mt-2">{count}</h2>
                <p className="hidden sm:block text-xs text-gray-400 mt-2">View products</p>
            </div>
            <div className={`w-8 h-8 sm:w-12 sm:h-12 shrink-0 rounded-lg flex items-center justify-center text-sm sm:text-xl ${bg} text-${color}-600`}>{icon}</div>
        </div>
    </button>
   );

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50 px-4 py-8 pt-28 sm:px-6 lg:px-10">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">All Products</h1>
                            <p className="mt-2 text-sm text-gray-500">Manage all your products from one place.</p>
                        </div>
                        <Link to="/addProduct" className="flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-700">
                            <FaPlus /> Add Product
                        </Link>
                    </div>
                   
                   <div className="mb-8">
                       <h2 className="text-lg font-bold text-gray-800 mb-4">Product Categories</h2>
                    <div className="grid grid-cols-3 gap-2 sm:gap-4">
                      <CategoryCard title="Active" count={activeProduct.length} icon={<FaCheckCircle />} type="Active" color="green" bg="bg-green-50" />
                      <CategoryCard title="Pending" count={pendingProduct.length} icon={<FaClock />} type="Pending" color="yellow" bg="bg-yellow-50" />
                      <CategoryCard title="Out of Stock" count={outOfStockProduct.length} icon={<FaBan />} type="OutOfStock" color="red" bg="bg-red-50" />
                    </div>
                     </div>
                   

                    <section className="rounded-2xl border  border-gray-100 grid sm:grid-cols-1 gap-3 lg:grid-cols-2  p-4 shadow-sm">
                                {selectedProducts.length > 0 ? selectedProducts.map(item => <ProductCard key={item.id} product={item} />) : (
                                <div className="py-16 flex justify-center items-center flex-col ">
                                    <FaBox className="mx-auto mb-3 text-4xl text-gray-300" />
                                    <h3 className="font-semibold text-gray-700">No products found</h3>
                                    <p className="mt-1 text-sm text-gray-400">There are no products in this category.</p>
                                </div>
                            )}
                    </section>

                </div>
            </main>
        </>
    );
}
