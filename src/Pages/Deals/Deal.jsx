import React from 'react';
import CommonPage from '../../Components/Shared/CommonPage';
const service = [
    {
        image: 'https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/category-1.svg',
        title: 'Best prices & offers',
        description: 'Orders 50 or more'
    },
    {
        image: 'https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-2.svg',
        title: 'Wide assortment',
        description: 'When you sign up'
    },
    {
        image: 'https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-3.svg',
        title: 'Free Delivery',
        description: '24/7 amazing services'
    },
    {
        image: 'https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-4.svg',
        title: 'Easy Returns',
        description: 'Mega Discount'
    },
    {
        image: 'https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/category-10.svg',
        title: '100% Satisfaction',
        description: 'with in30 days'
    }
]

const Deal = () => {
    return (
        <div>
            <div>
                <CommonPage></CommonPage>
            </div>
            <div>
                <div className='flex items-center justify-between bg-green-100 mx-auto px-12  py-4 lg:py-0 my-10'>
                    <div className='space-y-10'>
                        <h2 className='lg:text-5xl text-3xl font-semibold text-gray-700'>Stay home & get your daily <br />
                            needs from our shop</h2>
                        <p className='text-gray-500'>Start You'r Daily Shopping with <span className='text-green-500'>Nest Mart</span></p>
                        <div className='flex items-center border bg-white border-gray-400 justify-between rounded-full'>
                            <input className='pl-10' type="text" placeholder='Enter Your email' />
                            <p className='rounded-full px-8 py-4 bg-green-500 text-white'><a href="">Subscribe</a></p>
                        </div>
                    </div>
                    <div>
                        <img className='hidden lg:block' src="https://nest-frontend-v6.vercel.app/assets/imgs/banner/banner-13.png" alt="" />
                    </div>
                </div>
                <div className='grid grid-cols-1 lg:grid-cols-5 mx-auto gap-4 px-4 mb-10'>
                    {
                        service.map((item) => (
                            <div className='flex items-center gap-3 border border-gray-200 py-4 px-2 bg-gray-200 rounded-md '>
                                <div>
                                    <img className='w-12' src={item.image} alt="" />
                                </div>
                                <div>
                                    <p className='text-xl font-semibold text-gray-700'>{item.title}</p>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default Deal;