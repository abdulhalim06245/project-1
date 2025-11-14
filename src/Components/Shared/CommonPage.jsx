import React from 'react';
import { IoMdHome } from "react-icons/io";
import HomeProducts from '../../Pages/Home/HomeComponents/HomeProducts/HomeProducts';
import { Link } from 'react-router';
import { FaStar } from "react-icons/fa";

const categories = [
    { name: "Milks & Dairies", count: 30, icon: "https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/category-1.svg" },
    { name: "Clothing", count: 11, icon: "https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/category-2.svg" },
    { name: "Pet Foods", count: 0, icon: "https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/category-3.svg" },
    { name: "Baking material", count: 36, icon: "https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/category-4.svg" },
    { name: "Fresh Fruit", count: 51, icon: "https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/category-5.svg" },
];
const products = [
    {
        name: "Chen Cardigan",
        price: 99.5,
        rating: 4.5,
        img: "https://nest-frontend-v6.vercel.app/assets/imgs/shop/product-1-1.jpg",
    },
    {
        name: "Chen Sweater",
        price: 89.5,
        rating: 4,
        img: "https://nest-frontend-v6.vercel.app/assets/imgs/shop/product-2-1.jpg",
    },
    {
        name: "Colorful Jacket",
        price: 25,
        rating: 3,
        img: "https://nest-frontend-v6.vercel.app/assets/imgs/shop/product-3-1.jpg",
    },
];

const CommonPage = () => {
    return (
        <div className='container mx-auto px-8  py-10'>
            <div className='flex items-center justify-between container mx-auto px-24 bg-green-100 py-20 rounded-md'>
                <div className='space-y-4'>
                    <h2 className='text-4xl font-semibold text-gray-800'>Snack</h2>
                    <div className='flex items-center gap-4 text-xl text-gray-500'>
                        <div className='flex items-center gap-1'>
                            <IoMdHome className='text-green-700' />
                            <Link to={"/"}><p className='text-green-400'><a href="">Home</a></p></Link>
                        </div>
                        <p><a href="">Shop</a></p>
                        <p><a href="">Snack</a></p>

                    </div>
                </div>
                <div className='flex items-center gap-4'>
                   <div>
                    <Link to={"/SecondCommon"}> <p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Cabbage</a></p></Link>
                   </div>
                   <div>
                    <Link to={"/SecondCommon"}> <p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Broccoli</a></p></Link>
                   </div>
                    <div>
                        <Link to={"/SecondCommon"}><p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Artichoke</a></p></Link>
                    </div>
                    <div>
                        <Link to={"/SecondCommon"}><p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Celery</a></p></Link>
                    </div>
                    <div>
                        <Link to={"/SecondCommon"}><p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Spinach</a></p></Link>
                    </div>
                </div>
            </div>
            <div className='flex items-center'>
                <div>
                    <HomeProducts></HomeProducts>
                </div>
                <div className='space-y-4 pt-10'>
                    <div className="bg-white shadow-sm rounded-2xl p-6  max-w-xs">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Category</h2>
                        <div className="h-1 w-20 bg-green-300 rounded mb-4"></div>
                        <div className="space-y-4">
                            {categories.map((cat, i) => (
                                <button
                                    key={i}
                                    className="w-full bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between hover:shadow-md transition"
                                >
                                    <div className="flex items-center gap-3">
                                        <img src={cat.icon} alt={cat.name} className="w-10 h-10" />
                                        <span className="text-gray-700 font-medium">{cat.name}</span>
                                    </div>
                                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                                        {cat.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white shadow-sm rounded-2xl p-6 w-full max-w-xs mt-4">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">New products</h2>
                        <div className="h-1 w-24 bg-green-300 rounded mb-4"></div>
                        <div className="space-y-5">
                            {products.map((p, i) => (
                                <div key={i} className="flex items-center gap-4 pb-4 border-b rounded-md border-gray-200 ">
                                    <img src={p.img} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                                    <div>
                                        <h3 className="font-semibold text-green-600 text-sm">{p.name}</h3>
                                        <p className="text-gray-500 text-sm font-medium">${p.price}</p>
                                        <div className='flex items-center gap-1 text-yellow-500'>
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>
                    <div>

                    </div>


                </div>
            </div>
        </div>
    );
};

export default CommonPage;