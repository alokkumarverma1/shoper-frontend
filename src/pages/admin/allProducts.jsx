
import Navbar from "../reusable-pages/Navbar";
import { FaClock, FaCheckCircle, FaPlus, FaBox } from "react-icons/fa";
import { Link, useNavigate} from "react-router-dom";
import { useLocation } from "react-router-dom";


export function AllProduct() {

    const navigate = useNavigate();
    const location = useLocation();
    const product = location.state;

    const pendingProduct = product.filter(data => data.status === "Pending");
    const activeProduct = product.filter(data => data.status === "Active");

  
    const ProductCard = ({ product }) => {

        const actualPrice = product.regularPrice ?? 0;
        const currentPrice = product.salePrice ?? actualPrice;

        const discount = actualPrice > currentPrice  ? Math.round(((actualPrice - currentPrice) / actualPrice) * 100)  : 0;

       return (
    <div className="product w-full min-h-32 p-2 gap-3 rounded-2xl shadow border border-purple-300 flex items-center">

        <div className="img bg-purple-100 w-28 sm:w-36 h-28 shrink-0 rounded-xl overflow-hidden">
            <img src={product.img} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div className="daa flex-1 min-w-0 flex items-center justify-between gap-3">

            <div className="left min-w-0 flex flex-col gap-1">
                <h2 className="font-semibold text-gray-800 truncate">{product.name}</h2>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-bold text-purple-700">₹{product.salePrice}</span>
                    <span className="text-sm text-gray-400 line-through">₹{product.regularPrice}</span>
                    <span className="text-xs font-semibold text-green-600">
                        {Math.round(((product.regularPrice - product.salePrice) / product.regularPrice) * 100)}% OFF
                    </span>
                </div>

                <p className="text-sm text-gray-600">
                    Available Stock: <span className="font-semibold">{product.stock}</span>
                </p>

                <p className="text-sm text-gray-500 truncate">
                    Brand: {product.brand}
                </p>
            </div>

            <div className="right shrink-0 flex flex-col gap-2">
                <button onClick={() => navigate("/editProduct", { state: product })} className="px-3 sm:px-5 py-2 text-sm rounded-lg bg-purple-600 text-white hover:bg-purple-700">
                    Edit
                </button>

                <button onClick={() => navigate("/productDetails", { state: product })} className="px-3 sm:px-5 py-2 text-sm rounded-lg border border-purple-500 text-purple-700 hover:bg-purple-50">
                    Show
                </button>
            </div>

        </div>
    </div>
);
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-50 px-4 py-8 pt-28 text-gray-800 sm:px-6 lg:px-10">

                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold sm:text-3xl">All Products</h1>
                        <p className="mt-2 text-sm text-gray-500">Manage your active and pending products</p>
                    </div>

                <Link to={"/addProduct"} >
                <button type="button" className="flex cursor-pointer items-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-700">
                        <FaPlus /> Add Product
                    </button>
                </Link>
                </div>

                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

                    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="mb-3 flex items-center gap-3 text-purple-600">
                            <FaBox /> <span className="text-sm">Total Products</span>
                        </div>
                        <h2 className="text-3xl font-bold">{product.length}</h2>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="mb-3 flex items-center gap-3 text-green-600">
                            <FaCheckCircle /> <span className="text-sm">Active Products</span>
                        </div>
                        <h2 className="text-3xl font-bold">{activeProduct.length}</h2>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="mb-3 flex items-center gap-3 text-yellow-600">
                            <FaClock /> <span className="text-sm">Pending Products</span>
                        </div>
                        <h2 className="text-3xl font-bold">{pendingProduct.length}</h2>
                    </div>

                </div>

                {product.length === 0 ? (
                    <div className="rounded-2xl border border-gray-100 bg-white py-20 text-center shadow-sm">
                        <FaBox className="mx-auto mb-3 text-4xl text-gray-300" />
                        <h2 className="font-semibold text-gray-700">No products found</h2>
                        <p className="mt-1 text-sm text-gray-400">Start by adding your first product.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                        <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h2 className="flex items-center gap-2 text-lg font-bold"><FaCheckCircle className="text-green-500" /> Active Products</h2>
                                    <p className="mt-1 text-xs text-gray-500">Approved and published products</p>
                                </div>
                                <span className="rounded-full bg-green-50 px-3 py-1 text-sm text-green-600">{activeProduct.length}</span>
                            </div>

                            <div className="space-y-3">
                                {activeProduct.map(item => <ProductCard key={item.id} product={item} />)}
                                {activeProduct.length === 0 && <p className="py-10 text-center text-gray-400">No active products found.</p>}
                            </div>
                        </section>

                        <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h2 className="flex items-center gap-2 text-lg font-bold"><FaClock className="text-yellow-500" /> Pending Products</h2>
                                    <p className="mt-1 text-xs text-gray-500">Products waiting for approval</p>
                                </div>
                                <span className="rounded-full bg-yellow-50 px-3 py-1 text-sm text-yellow-600">{pendingProduct.length}</span>
                            </div>

                            <div className="space-y-3">
                                {pendingProduct.map(item => <ProductCard key={item.id} product={item} />)}
                                {pendingProduct.length === 0 && <p className="py-10 text-center text-gray-400">No pending products found.</p>}
                            </div>
                        </section>

                    </div>
                )}

            </div>
        </>
    );
}
