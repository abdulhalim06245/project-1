import React, { useEffect, useState } from 'react';
import { FaStar } from "react-icons/fa";
import { IoMdHome } from 'react-icons/io';
import { Link } from 'react-router';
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
const SecondCommon = () => {
    const [cards, setCards] = useState([])
    useEffect(() => {
        fetch("/secondCommon.json")
            .then(res => res.json())
            .then(data => setCards(data))
    }, [])
    return (
        <div>
            <div className='flex items-center justify-between container mx-auto px-24 bg-green-100 py-20 rounded-md'>
                <div className='space-y-4'>
                    <h2 className='text-4xl font-semibold text-gray-800'>Blog & News</h2>
                    <div className='flex items-center gap-4 text-xl text-gray-500'>
                        <div className='flex items-center gap-1'>
                            <IoMdHome className='text-green-700' />
                            <Link to={"/"}><p className='text-green-400'><a href="">Home</a></p></Link>
                        </div>
                        <p><a href="">Blog&news</a></p>


                    </div>
                </div>
                <div className='flex items-center gap-4'>
                    <div>
                        <Link to={"/SecondCommon"}> <p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Shopping</a></p></Link>
                    </div>
                    <div>
                        <Link to={"/SecondCommon"}> <p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Recips</a></p></Link>
                    </div>
                    <div>
                        <Link to={"/SecondCommon"}><p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Kitchen</a></p></Link>
                    </div>
                    <div>
                        <Link to={"/SecondCommon"}><p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">News</a></p></Link>
                    </div>
                    <div>
                        <Link to={"/SecondCommon"}><p className='border border-gray-200 px-4 py-2 rounded-full bg-white text-xl'><a href="">Food</a></p></Link>
                    </div>
                </div>
            </div>
            <div className='flex items-center gap-12 container mx-auto px-12 py-10'>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 '>
                    {
                        cards.map((card) => (
                            <div className=' rounded-xl w-84'>

                                <img
                                    src={card.image}
                                    alt=""
                                    className="w-84 h-64 object-cover rounded-xl"
                                />
                                <div className="p-5 text-center">

                                    <p className="text-gray-400 text-sm">{card.category}</p>
                                    <h3 className="text-2xl font-semibold text-gray-800 mt-1 mb-3">
                                        {card.title}
                                    </h3>
                                    <div className="flex justify-center gap-3 text-sm text-gray-500">
                                        <span>{card.date}</span>•<span>{card.views}</span>•
                                        <span>{card.readTime}</span>
                                    </div>
                                </div>
                            </div>

                        ))
                    }
                </div >
                <div className='space-y-12'>
                    <div>
                        <Link to={"/Common"}>
                        <div className="bg-white shadow-sm rounded-2xl p-6  w-80">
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
                    </Link>
                    </div>
                    <div>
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
                    </div>
                    <div className='border border-gray-200 px-4 py-4 rounded-xl my-4 shadow-sm'>
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Gallery</h2>
                        <div className="h-1 w-24 bg-green-300 rounded mb-4"></div>
                        <div className='grid grid-cols-3'>
                            <img className='w-24' src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-1.jpg" alt="" />
                            <img className='w-24' src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-3.jpg" alt="" />
                            <img className='w-24' src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-2.jpg" alt="" />
                            <img className='w-24' src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-4.jpg" alt="" />
                            <img className='w-24' src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-5.jpg" alt="" />
                            <img className='w-24' src="https://nest-frontend-v6.vercel.app/assets/imgs/shop/thumbnail-6.jpg" alt="" />
                        </div>
                    </div>
                    <div className='border border-gray-200 p-4 my-10 rounded-xl shadow-sm'>
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Popular Tags</h2>
                        <div className="h-1 w-24 bg-green-300 rounded mb-4"></div>
                        <div className='grid grid-cols-2 gap-4'>
                            <p className='text-xl text-green-500 border border-gray-200 px-6 py-2 rounded-full hover:text-orange-500'><a href="">Cabbage</a></p>
                            <p className='text-xl text-green-500 border border-gray-200 px-6 py-2 rounded-full hover:text-orange-500'><a href="">Brocoli</a></p>
                            <p className='text-xl text-green-500 border border-gray-200 px-6 py-2 rounded-full hover:text-orange-500'><a href="">Smoothie</a></p>
                            <p className='text-xl text-green-500 border border-gray-200 px-6 py-2 rounded-full hover:text-orange-500'><a href="">Fruits</a></p>
                            <p className='text-xl text-green-500 border border-gray-200 px-6 py-2 rounded-full hover:text-orange-500'><a href="">Salad</a></p>
                            <p className='text-xl text-green-500 border border-gray-200 px-6 py-2 rounded-full hover:text-orange-500'><a href="">Appetizer</a></p>
                        </div>
                    </div>
                    <div className="relative w-[320px] h-[360px] rounded-2xl overflow-hidden my-10 shadow-md mx-auto">
                        <img
                            src="https://nest-frontend-v6.vercel.app/assets/imgs/banner/banner-11.png"
                            alt="Organic Juice"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute"></div>
                        <div className="absolute bottom-30 left-6 text-black">
                            <p className="text-sm opacity-80">Organic</p>
                            <h2 className="text-2xl font-bold leading-snug">
                                Save 17% <br /> on <span className="text-green-400">Organic</span> <br /> Juice
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecondCommon;