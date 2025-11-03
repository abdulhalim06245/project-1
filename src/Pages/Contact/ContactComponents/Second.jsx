import React from 'react';
import { FaMapMarkerAlt } from "react-icons/fa";
<FaMapMarkerAlt />

const Second = () => {
    return (
        <div>
            <div>
                <div>
                    <img className='w-full h-80' src="https://c.basemaps.cartocdn.com/light_nolabels/1/1/1.png" alt="" />
                </div>
                <div className='grid grid-cols-1 lg:grid-cols-3 container gap-5 my-5 mx-auto lg:px-16 px-4'>
                    <div className='space-y-4'>
                        <h4 className='text-2xl font-semibold text-green-400'>Office</h4>
                        <p className='text-gray-500'>
                            205 North Michigan Avenue, Suite 810 <br />
                            Chicago, 60601, USA <br />
                            Phone: (123) 456-7890 <br />
                            Email: contact@Evara.com <br />
                        </p>
                        <div className='flex items-center gap-2 rounded-md text-white bg-green-500 w-40 px-4 py-2'>
                            <FaMapMarkerAlt className='text-xl' />
                            <a href="">View Map</a>
                        </div>
                    </div>
                    <div className='space-y-4'>
                        <h4 className='text-2xl font-semibold text-green-400'>Studio</h4>
                        <p className='text-gray-500'>
                            205 North Michigan Avenue, Suite 810 <br />
                            Chicago, 60601, USA <br />
                            Phone: (123) 456-7890 <br />
                            Email: contact@Evara.com <br />
                        </p>
                        <div className='flex items-center gap-2 rounded-md text-white bg-green-500 w-40 px-4 py-2'>
                            <FaMapMarkerAlt className='text-xl' />
                            <a href="">View Map</a>
                        </div>
                    </div>
                    <div className='space-y-4'>
                        <h4 className='text-2xl font-semibold text-green-400'>Shop</h4>
                        <p className='text-gray-500'>
                            205 North Michigan Avenue, Suite 810 <br />
                            Chicago, 60601, USA <br />
                            Phone: (123) 456-7890 <br />
                            Email: contact@Evara.com <br />
                        </p>
                        <div className='flex items-center gap-2 rounded-md text-white bg-green-500 w-40 px-4 py-2'>
                            <FaMapMarkerAlt className='text-xl' />
                            <a href="">View Map</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Second;