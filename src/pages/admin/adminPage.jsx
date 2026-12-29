
import React, { useState } from "react";
import Navbar from "../reusable-pages/Navbar";
import ItemHeading from "../reusable-pages/itemHeading";
import { FaPlus, FaShoppingBag, FaUndo, FaRupeeSign, FaBox, FaCheckCircle, FaExclamationTriangle, FaArrowUp, FaArrowDown, FaArrowRight } from "react-icons/fa";
import { Link, Links } from "react-router-dom";
import { toast } from "sonner";
import { GetAllProducts } from "../../sevice/produtctService";
import { useEffect } from "react";

const monthlyData = [
    { title: "Last Month Revenue", value: "₹65,850", icon: <FaRupeeSign />, color: "purple", change: "Previous month" },
    { title: "Current Month Revenue", value: "₹84,250", icon: <FaRupeeSign />, color: "green", change: "+27.9% from last month", up: true }
];

const orderData = [
    { title: "Last Month Orders", value: "185", icon: <FaShoppingBag />, color: "blue", change: "Previous month" },
    { title: "Current Month Orders", value: "248", icon: <FaShoppingBag />, color: "purple", change: "+34% from last month", up: true }
];


const colors = {
    purple: "bg-purple-50 text-purple-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600"
};

const Card = ({ item }) => (
    <div className="group bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg hover:shadow-purple-100/70 hover:border-purple-200 transition-all duration-300">
        <div className="flex justify-between items-start">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg ${colors[item.color]}`}>{item.icon}</div>
            {item.up && <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-lg"><FaArrowUp /> {item.change.split(" ")[0]}</span>}
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mt-5 tracking-tight">{item.value}</h2>
        <p className="text-sm font-medium text-slate-600 mt-1">{item.title}</p>
        <p className="text-xs text-slate-400 mt-2">{item.description || item.change}</p>
    </div>
);

export default function Admin() {

    const [product , setProduct] = useState([]);
        const totalProducts = product.length;

    const activeProduct = product.filter((item) => item.status !== "Pending");
     
    const productData = [
    { title: "Total Products", value:totalProducts, icon: <FaBox />, color: "purple", description: "Products in inventory" },
    { title: "Active Products", value: activeProduct.length, icon: <FaCheckCircle />, color: "green", description: "Currently available" },
    { title: "Out of Stock", value: "0", icon: <FaExclamationTriangle />, color: "orange", description: "Need restocking" }
];

  // call all admin products
   useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await GetAllProducts();
                setProduct(res.data);
            } catch (error) {
                toast.error("Failed to fetch products");
            }
        };
        fetchProducts();
    }, []);
    


    return (
        <>
            <Navbar />
            <main className="admin w-full min-h-screen bg-[#faf9fd] py-24 px-4 sm:px-8">
                <div className="max-w-6xl mx-auto">

                    {/* Dashboard Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-9">
                        <div>
                            <p className="text-xs font-semibold text-purple-600 uppercase tracking-widest mb-2">Store Management</p>
                            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">Admin Dashboard</h1>
                            <p className="text-sm text-slate-500 mt-2">Manage your store and monitor business performance.</p>
                        </div>
                        <span className="text-xs font-medium text-slate-500 bg-white border border-slate-200 px-4 py-2.5 rounded-xl">Store Overview</span>
                    </div>

                    {/* Add Product */}
                    <section className="relative overflow-hidden w-full rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-50 via-white to-violet-50 flex flex-col sm:flex-row justify-between items-center gap-5 px-6 sm:px-8 py-7 shadow-sm hover:shadow-lg hover:shadow-purple-100/70 transition-all duration-300">
                        <div className="relative z-10">
                            <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">Inventory Management</span>
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mt-2">Add New Product</h2>
                            <p className="text-sm text-slate-500 mt-2">Expand your store by adding new products to inventory.</p>
                        </div>
                        <Link to={"/addProduct"}> <button className="relative z-10 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 hover:-translate-y-0.5 transition-all shadow-lg shadow-purple-200"><FaPlus /> Add Product <FaArrowRight className="text-xs ml-1" /></button> </Link>
                        <div className="absolute -right-8 -top-16 w-48 h-48 rounded-full bg-purple-100/60 blur-2xl" />
                    </section>

                    {/* Today's Orders */}
                    <div className="mt-11">
                        <ItemHeading data={"Today's Orders"} />
                    </div>
                    <section className="grid grid-cols-2 gap-4 sm:gap-6 mt-5">
                        <Card item={{ title: "Total Orders", value: "25", icon: <FaShoppingBag />, color: "purple", description: "Orders received today" }} />
                        <Card item={{ title: "Total Returns", value: "03", icon: <FaUndo />, color: "orange", description: "Returns requested today" }} />
                    </section>

                    {/* Revenue Overview */}
                    <div className="mt-12">
                        <ItemHeading data={"Revenue Overview"} />
                    </div>
                    <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-5">
                        {monthlyData.map((item, i) => <Card key={i} item={item} />)}
                    </section>

                    {/* Orders Overview */}
                    <div className="mt-12">
                        <ItemHeading data={"Orders Overview"} />
                    </div>
                    <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-5">
                        {orderData.map((item, i) => <Card key={i} item={item} />)}
                    </section>

                    {/* All Products */}
                    <div className="mt-12">
                        <ItemHeading data={"All Products"} />
                    </div>
                    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-5">
                        {productData.map((item, i) => <Card key={i} item={item} />)}
                    </section>
                    <div className="show-all-product mt-5">
                        <Link to={"/allProducts"} state={product}>  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 py-3 text-sm font-semibold text-white shadow-md cursor-pointer shadow-purple-100 transition hover:bg-purple-700"><FaCheckCircle /> See Products</button> </Link>
                    </div>

                    {/* Inventory Summary */}
                    <section className="mt-6 bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-semibold text-slate-700">Inventory Availability</h3>
                            <span className="text-sm font-bold text-purple-600">90%</span>
                        </div>
                        <div className="w-full h-2.5 bg-orange-100 rounded-full overflow-hidden"><div className="w-[90%] h-full bg-gradient-to-r from-purple-500 to-violet-400 rounded-full" /></div>
                        <p className="text-xs text-slate-400 mt-3">320 products available out of 356 total products.</p>
                    </section>

                </div>
            </main>
        </>
    );
}
