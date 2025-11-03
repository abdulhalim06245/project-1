import React from 'react';

const Form = () => {
    return (
        <div className='grid grid-cols-1 lg:grid-cols-2  container mx-auto px-16  gap-18 my-10'>
            <div className='space-y-4'>
                <p className='text-xl font-semibold text-green-500'>Contact form</p>
                <h1 className='text-5xl font-bold text-gray-800'>Drop Us a Line</h1>
                <p>Your email address will not be published. Required fields are marked *</p>
                <div>
                    <input className='border border-gray-200 px-4 py-4 mr-4 rounded-md lg:w-80' type="text" placeholder='Enter your name' />
                    <input className='border border-gray-200 px-4 py-4 lg:w-80 rounded-md' type="email" name="" id="" placeholder='Enter Your email' />
                </div>
                <div>
                    <input className='border border-gray-200 px-4 py-4 mr-4 rounded-md lg:w-80' type="text" placeholder='Phone Number' />
                    <input className='border border-gray-200 px-4 py-4 rounded-md lg:w-80 ' type="text" placeholder='Subject' />
                </div>
                <div>
                    <input className='border border-gray-200  w-160 h-40 mr-4' type="text" placeholder='Message' />
                </div>
                <div className='w-40 px-4 py-4 rounded-md bg-gray-800 text-white'>
                    <a href="">Send Message</a>
                </div>
            </div>
            <div className='text-end'>
                <img className='lg:w-140 lg:h-120 rounded-md ' src="https://nest-frontend-v6.vercel.app/assets/imgs/page/contact-2.png" alt="" />
            </div>
        </div>
    );
};

export default Form;