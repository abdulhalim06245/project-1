import React, { useEffect, useState } from 'react';
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router';


const SmallCard = () => {
    const [card, setCard] = useState([]);

    useEffect(() => {
        fetch("/smallCard.json")
            .then(res => res.json())
            .then(data => setCard(data))
    }, []);

    return (
        <div>
            <div className='flex items-center justify-between conatiner mx-auto px-12 text-2xl font-semibold text-gray-800 pb-4'>
                <h3>Top selling</h3>
                <h3>Trending Products</h3>
                <h3>Reacently added</h3>
                <h3 >Top Rated</h3>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-4 container mx-auto px-12 gap-4 mb-10'>
                {
                    card.map(card => (
                        <Link to={"/Common"}>
                            <div className='flex items-center gap-5 border border-gray-200 rounded'>
                                <img className='w-30' src={card.image} alt="" />
                                <div>
                                    <p className=' font-bold'>{card.title}</p>
                                    <div className='flex items-center gap-1'>
                                        <FaStar className='text-yellow-500' />
                                        <FaStar className='text-yellow-500' />
                                        <FaStar className='text-yellow-500' />
                                        <FaStar className='text-yellow-500' />
                                        <p className='pl-4'>({card.rating})</p>
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <p className='text-lg font-bold text-green-500'>${card.nPrice}</p>
                                        <p className='text-gray-500 line-through'>${card.oldPrice}</p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))
                }

            </div>
        </div>
    );
};

export default SmallCard;
