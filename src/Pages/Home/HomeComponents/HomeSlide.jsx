import React from 'react';

const HomeSlide = () => {
    return (
        <div className='container mx-auto lg:px-12 px-4 py-10'>
            <div className="carousel rounded-2xl w-full">

                <div id="slide1" className="carousel-item relative h-[280px] lg:h-auto w-full">
                    <img src="https://nest-frontend-v6.vercel.app/assets/imgs/slider/slider-2.png" className="w-full" />

                    <div className="absolute top-1/2 -translate-y-1/2 lg:left-20 left-5 space-y-4 lg:space-y-6">
                        <h2 className='lg:text-7xl text-2xl font-semibold text-gray-700 leading-tight'>
                            Fresh Vegetables <br /> Big Discount
                        </h2>

                        <p className='text-gray-500 lg:text-2xl text-base'>
                            Save upto 50% off on your first order
                        </p>

                        <div className='flex items-center border bg-white border-gray-400 justify-between rounded-full w-[250px] lg:w-[400px]'>
                            <input className='pl-4 lg:pl-5 py-2 lg:py-5 outline-none text-sm lg:text-base' type="text" placeholder='Enter Your email' />
                            <p className='rounded-full px-4 py-2 lg:px-6 lg:py-5 bg-green-500 text-white cursor-pointer text-sm lg:text-base'>
                                Subscribe
                            </p>
                        </div>
                    </div>

                    <div className="absolute left-3 right-5 bottom-5 lg:bottom-55 flex justify-between">
                        <a href="#slide2" className="btn btn-circle">❮</a>
                        <a href="#slide2" className="btn btn-circle">❯</a>
                    </div>
                </div>

                <div id="slide2" className="carousel-item relative h-[280px] lg:h-auto w-full">
                    <img src="https://nest-frontend-v6.vercel.app/assets/imgs/slider/slider-1.png" className="w-full" />

                    <div className="absolute top-1/2 -translate-y-1/2 lg:left-20 left-5 space-y-4 lg:space-y-6">
                        <h2 className='lg:text-7xl text-2xl font-semibold text-gray-700 leading-tight'>
                            Don't miss amazing <br /> grocery deals
                        </h2>

                        <p className='text-gray-500 lg:text-2xl text-base'>
                            Sign up for daily newsletter
                        </p>

                        <div className='flex items-center border bg-white border-gray-400 justify-between rounded-full w-[250px] lg:w-[400px]'>
                            <input className='pl-4 lg:pl-5 py-2 lg:py-5 outline-none text-sm lg:text-base' type="text" placeholder='Enter Your email' />
                            <p className='rounded-full px-4 py-2 lg:px-6 lg:py-5 bg-green-500 text-white cursor-pointer text-sm lg:text-base'>
                                Subscribe
                            </p>
                        </div>
                    </div>

                    <div className="absolute left-3 right-5 bottom-5 lg:bottom-55 flex justify-between">
                        <a href="#slide1" className="btn btn-circle">❮</a>
                        <a href="#slide1" className="btn btn-circle">❯</a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default HomeSlide;
