import React from 'react';
import { FaStar } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router';


const ProductCrad1 = ({ product }) => {
    return (
        <div>
            <div className='border border-gray-200  px-4 py-2 space-y-2 h-full rounded-md '>
                <img className='w-64' src={product.image} alt="" />
                <div>
                    <h3 className='font-bold hover:text-green-500'>{product.title}</h3>
                    <div className='flex items-center gap-1 text-yellow-500'>
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <div className='text-gray-800'> ({product.rating})</div>
                    </div>
                </div>
                <div>
                    <p>By <span className='text-green-500'>{product.brand}</span></p>
                </div>
                <div className='flex items-center justify-between '>
                    <div className='flex items-center gap-2'>
                        <p className='text-lg text-green-500 font-bold'>${product.price}</p>
                        <p className='line-through text-gray-500'>$ {product.oldPrice}</p>
                    </div>
                    <Link to={`/product/${product.id}`}>
                        <div className='flex items-center text-white hover:bg-green-700 hover:scale-105 duration-500 bg-green-400 gap-2 px-3 py-2 rounded-md'>
                            <FaShoppingCart />
                            <p><a href="">Add</a></p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCrad1;