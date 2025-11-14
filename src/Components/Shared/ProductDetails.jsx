import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { FaStar } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";


const ProductDetails = () => {
    const { id } = useParams()
    const [products, setProducts] = useState([])
    useEffect(() => {
        fetch("/products.json")
            .then(res => res.json())
            .then(data => setProducts(data))
    }, [])
    const product = products.find(product => product.id == id)
    return (
        <div className='flex items-center justify-center container mx-auto px-24 '>
            <div>
                <img className='w-200' src={product?.image} alt="" />
            </div>
            <div className='space-y-4'>
                <h2 className='text-4xl font-bold'>{product?.title}</h2>
                <div className='flex items-center gap-1'>
                    <FaStar className='text-yellow-500 text-xl' />
                    <FaStar className='text-yellow-500 text-xl' />
                    <FaStar className='text-yellow-500 text-xl' />
                    <FaStar className='text-yellow-500 text-xl' />
                    <FaStar className='text-yellow-500 text-xl' />
                    <p className='text-gray-500 pl-4'>(32 reviews)</p>
                </div>
                <div className='flex items-center gap-3'>
                    <p className='text-2xl font-bold text-green-500'>${product?.price}</p>
                    <p className='line-through text-xl text-gray-500'>${product?.oldPrice}</p>
                </div>
                <div>
                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam rem officia, corrupti reiciendis minima nisi modi, quasi, odio minus dolore impedit fuga eum eligendi.</p>
                </div>
                <div className='flex items-center gap-3'>
                    <p className='text-xl'>size/weight:</p>
                    <p>50g</p>
                    <p>60g</p>
                    <p>80g</p>
                    <p>100g</p>
                </div>
                <div>
                    <div className='flex items-center w-40 text-white hover:bg-green-700 hover:scale-105 duration-500 bg-green-400 gap-2 px-3 py-2 rounded-md'>
                        <FaShoppingCart />
                        <p><a href="">Add to Cart</a></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;