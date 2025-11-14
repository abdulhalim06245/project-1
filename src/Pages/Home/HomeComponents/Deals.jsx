import React, { useEffect, useState } from 'react';
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router';


const Deals = () => {
    const [deals, setDeals] = useState([])
    useEffect(() => {
        fetch("/Deals.json")
            .then(res => res.json())
            .then(data => setDeals(data))
    }, [])
    return (
        <div className='grid relative grid-cols-1 lg:grid-cols-4 container mx-auto px-12 gap-4 mb-24 py-5'>
            {
                deals.map((deal) => (
                    <Link to={"/Deal"}>
                        <div>
                            <img src={deal.image} alt="" />
                            <div className='absolute bottom-24'>
                                <div className="grid grid-flow-col gap-2 text-center auto-cols-max container mx-auto px-4 ">
                                    <div className="flex flex-col p-2 bg-white text-black rounded-box ">
                                        <span className="countdown font-mono text-5xl">
                                            <span style={{ "--value": 15 }} aria-live="polite">15</span>
                                        </span>
                                        days
                                    </div>
                                    <div className="flex flex-col p-2 bg-white rounded-box text-black">
                                        <span className="countdown font-mono text-5xl">
                                            <span style={{ "--value": 10 }} aria-live="polite">10</span>
                                        </span>
                                        hours
                                    </div>
                                    <div className="flex flex-col p-2 bg-white rounded-box text-black">
                                        <span className="countdown font-mono text-5xl">
                                            <span style={{ "--value": 24 }} aria-live="polite">24</span>
                                        </span>
                                        min
                                    </div>
                                    <div className="flex flex-col p-2 bg-white rounded-box text-black">
                                        <span className="countdown font-mono text-5xl">
                                            <span style={{ "--value": 59 }} aria-live="polite">59</span>
                                        </span>
                                        sec
                                    </div>
                                </div>

                            </div>
                            <div className='container mx-auto px-6 py-5 absolute -bottom-24'>
                                <div className='border border-gray-200 w-70 px-8 py-2 shadow-md rounded-md  bg-white '>
                                    <p className='font-semibold'>{deal.title}</p>
                                    <div className='flex items-center gap-1 text-yellow-500'>
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <p className='text-gray-800'>(4.5)</p>
                                    </div>
                                    <div>
                                        <p className='text-green-500'><span className='text-gray-400'>By</span> {deal.brand}</p>
                                    </div>
                                    <div className='flex items-center justify-between'>
                                        <div className='flex items-center gap-3'>
                                            <p className='text-lg text-green-500 font-bold'>${deal.price}</p>
                                            <p className='line-through text-gray-500'>${deal.oldPrice}</p>
                                        </div>
                                        <div className='bg-green-200 px-4 py-2 rounded-md'>
                                            <p><a href="">Add</a></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>

                ))
            }
        </div>
    );
};

export default Deals;